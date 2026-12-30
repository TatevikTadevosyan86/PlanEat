import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest'
import request from 'supertest'
import { createRequire } from 'node:module'
import mongoose from 'mongoose'
import { app } from '../../server.js'
import { connectTestDatabase, clearDatabase, closeDatabase } from '../helpers/dbHelper.js'

// Covers the full request/response flow for registration and login against the real Express app.
describe('Integration: Authentication API', () => {
  beforeAll(async () => {
    await connectTestDatabase()
  })

  beforeEach(async () => {
    await clearDatabase()
  })

  afterAll(async () => {
    await closeDatabase()
  })

  const credentials = { email: 'security@example.test', password: 'a long test phrase', name: 'Test' }
  const post = (path, body) => request(app).post('/api/auth/' + path).send(body)

  it('uses single-use email links and revokes sessions after reset', async () => {
    const inbox = [], links = []
    vi.stubEnv('MATKNYT_PUBLIC_ORIGIN', 'https://app.example.test/')
    vi.stubEnv('RESEND_API_KEY', 'mock-only')
    vi.stubEnv('MATKNYT_EMAIL_FROM', 'test@example.test')
    vi.stubGlobal('fetch', async (_url, options) => {
      const mail = JSON.parse(options.body)
      const link = new URL(mail.text.split('\n')[2])
      links.push(link.origin + link.pathname + link.hash.split('=')[0])
      inbox.push(link.hash.split('=')[1])
      return {ok:true}
    })
    try {
      await post('register', credentials).expect(201)
      await vi.waitFor(() => expect(inbox.length).toBe(1))
      const session = (await post('login', credentials)).body.token
      const me = () => request(app).get('/api/auth/me').set('Authorization','Bearer ' + session)
      expect((await me()).body.user.emailVerified).toBe(false)
      await post('verify-email', {token:inbox[0]}).expect(200)
      await post('verify-email', {token:inbox[0]}).expect(400)
      expect((await me()).body.user.emailVerified).toBe(true)
      await post('forgot-password', {email:credentials.email}).expect(202)
      await vi.waitFor(() => expect(inbox.length).toBe(2))
      expect(links).toEqual(['https://app.example.test/matknyt/#verify','https://app.example.test/matknyt/#reset'])
      const devices = mongoose.model('MatknytPushDevice')
      const userId = (await me()).body.user.id
      await devices.create([{_id:'owned',userId},{_id:'other',userId:new mongoose.Types.ObjectId()}])
      const reset = {token:inbox[1], password:'A new example password'}
      await post('verify-email', reset).expect(400)
      await post('reset-password', {...reset,password:'short'}).expect(422)
      const results = await Promise.all([post('reset-password', reset),post('reset-password', reset)])
      expect(results.map(r=>r.status).sort()).toEqual([200,400])
      expect(await devices.distinct('_id')).toEqual(['other'])
      await me().expect(401)
      await post('login', credentials).expect(401)
      await post('login', {...credentials,password:reset.password}).expect(200)
    } finally {
      vi.unstubAllGlobals()
      vi.unstubAllEnvs()
    }
  },15000)

  it('delivers only current, unexpired reminders with a mock transport', async () => {
    const load = createRequire(import.meta.url)
    const push = load('../../routes/push')
    const transport = vi.spyOn(load('web-push'), 'sendNotification').mockResolvedValue({})
    try {
      await push.initialize()
      await post('register', credentials).expect(201)
      const owner = await mongoose.model('User').findOneAndUpdate(
        {email:credentials.email}, {$inc:{sessionVersion:1}}, {returnDocument:'after'}
      )
      const devices = mongoose.model('MatknytPushDevice')
      const common = {userId:owner._id,sessionVersion:owner.sessionVersion,
        lease:new Date(0),previewPrep:new Date(Date.now()-1000),expires:new Date(Date.now()+60000)}
      await devices.create([
        {...common,_id:'current',subscription:{label:'current'}},
        {...common,_id:'old',sessionVersion:0},
        {...common,_id:'deleted',userId:new mongoose.Types.ObjectId()},
        {...common,_id:'expired',expires:new Date(0)}
      ])
      await push.dispatch()
      expect(transport).toHaveBeenCalledTimes(1)
      expect(transport.mock.calls[0][0].label).toBe('current')
      expect(await devices.distinct('_id')).toEqual(['current'])
    } finally { transport.mockRestore() }
  },15000)

  it('rejects invalid signup fields and passwords beyond bcrypt capacity', async () => {
    for (const fields of [
      {email: 'bad@host'}, {email: {value:'test'}}, {password: []}, {name: 42},
      {name: 'a'.repeat(81)}, {name: '  '}, {password: 'x'.repeat(14)},
      {password: 'å'.repeat(37)}, {password: ' '.repeat(16)}
    ]) expect((await post('register', {...credentials, ...fields})).status).toBe(400)
    expect((await post('register', {...credentials, password: 'å'.repeat(36)})).status).toBe(201)
    expect((await post('login', {email: [], password: 3})).status).toBe(400)
  })

  it('limits concurrent requests, isolates emails, expires and resets on success', async () => {
    const login = body => post('login', body)
    const blocked = {...credentials, email: ' UNKnown@example.test '}
    const responses = await Promise.all(Array.from({length: 12}, () => login(blocked)))
    expect(responses.filter(r => r.status === 401)).toHaveLength(10)
    expect(responses.filter(r => r.status === 429)).toHaveLength(2)
    const result = await login({...blocked, email: 'unknown@example.test'})
    expect(result.status).toBe(429)
    expect(Number(result.headers['retry-after'])).toBeGreaterThan(0)
    await post('register', credentials)
    expect((await login({...credentials, password:'wrong'})).status).toBe(401)
    expect((await login(credentials)).status).toBe(200)
    const attempts = mongoose.model('LoginAttempt')
    expect(await attempts.countDocuments()).toBe(1)
    await attempts.updateMany({}, {expiresAt: new Date(0)})
    expect((await login(blocked)).status).toBe(401)
  })

  it('blocks even the correct password until the failure window expires', async () => {
    await post('register', credentials).expect(201)
    for (let i=0; i<10; i++) {
      await post('login', {...credentials, password:'wrong'}).expect(401)
    }
    await post('login', credentials).expect(429)
    await mongoose.model('LoginAttempt').updateMany({}, {expiresAt:new Date(0)})
    await post('login', credentials).expect(200)
  }, 15000)

  it('allows existing short passwords', async () => {
    const old = {...credentials, password:'old123'}
    await mongoose.model('User').create(old)
    expect((await post('login',old)).status).toBe(200)
  })

  it('keeps secrets out of error logs and responses', async () => {
    const log = vi.spyOn(console,'error').mockImplementation(() => {})
    const lookup = vi.spyOn(mongoose.model('User'),'findOne').mockRejectedValueOnce(new Error('private-marker'))
    try {
      const failed = await post('login', credentials)
      expect(failed.status).toBe(500)
      expect(failed.text).not.toContain('private-marker')
      await request(app).post('/api/auth/login').type('json').send('{"private-marker":').expect(400)
      await post('register', {...credentials, name:'a'.repeat(9000)}).expect(413)
      expect(log.mock.calls.flat().map(String).join()).not.toContain('private-marker')
    } finally {
      lookup.mockRestore()
      log.mockRestore()
    }
  })

  it('POST /api/auth/register - creates new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'newuser@example.com',
        password: 'Example test phrase 2026',
        name: 'New User'
      })
    
    expect(res.status).toBe(201)
    // Match the actual message with the period
    expect(res.body.message).toBe('User created successfully.')
  })

  it('POST /api/auth/register - rejects duplicate email', async () => {
    // First registration
    await request(app)
      .post('/api/auth/register')
      .send({
        email: 'duplicate@example.com',
        password: 'Example test phrase 2026',
        name: 'Duplicate User'
      })
    
    // Second registration (duplicate)
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'duplicate@example.com',
        password: 'Example test phrase 2026',
        name: 'Duplicate User'
      })
    
    // Backend returns 409 for duplicate email
    expect(res.status).toBe(409)
    expect(res.body.message).toContain('already exists')
  })

  it('POST /api/auth/login - returns JWT token', async () => {
    // First create a user
    await request(app)
      .post('/api/auth/register')
      .send({
        email: 'login@example.com',
        password: 'Example test phrase 2026',
        name: 'Login User'
      })
    
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'login@example.com',
        password: 'Example test phrase 2026'
      })
    
    expect(res.status).toBe(200)
    expect(res.body.token).toBeDefined()
    expect(res.body.user).toBeDefined()
  })

  it('POST /api/auth/login - rejects wrong password', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({
        email: 'wrongpass@example.com',
        password: 'Example test phrase 2026',
        name: 'Wrong Pass User'
      })
    
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'wrongpass@example.com',
        password: 'wrongpassword'
      })
    
    expect(res.status).toBe(401)
    // Match the actual message from  backend
    expect(res.body.message).toBe('Invalid email or password.')
  })

  it('POST /api/auth/login - rejects non-existent user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'nonexistent@example.com',
        password: 'Example test phrase 2026'
      })
    
    expect(res.status).toBe(401)
    expect(res.body.message).toBe('Invalid email or password.')
  })
})
