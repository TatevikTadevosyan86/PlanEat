// backend/tests/simple.test.js
import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { app } from '../../server.js'

// Smoke tests verify that the app boots and exposes the basic health endpoints expected by tooling.
describe('Simple API Tests', () => {
  it('opens the app at both Swedish domains and preserves the Render endpoint', async () => {
    for (const host of ['matknyt.se','www.matknyt.se']) {
      await request(app).get('/').set('Host',host).expect(302).expect('Location','/matknyt/')
      await request(app).get('/matknyt/').set('Host',host).expect(200).expect('Content-Type',/html/)
      await request(app).get('/api/health').set('Host',host).expect(200)
    }
    await request(app).get('/').set('Host','planeat-1.onrender.com').expect(200)
  })
  it('GET / returns welcome message', async () => {
    const res = await request(app).get('/')
    expect(res.status).toBe(200)
    expect(res.body.message).toContain('PlanEat')
  })

  it('GET /api/health returns status ok', async () => {
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body.status).toBe('ok')
  })
})
