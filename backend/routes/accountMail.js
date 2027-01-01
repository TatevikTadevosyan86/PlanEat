const { randomBytes, createHash } = require('node:crypto')
const bcrypt = require('bcryptjs')
const User = require('../models/User')
const reserveLogin = require('../middleware/loginAttempts')

const minute = 60000
const digest = (value) => createHash('sha256').update(value).digest('hex')
// Set only after the domain serves the app over HTTPS. Never trust request headers.
function appOrigin() {
  const value = process.env.MATKNYT_PUBLIC_ORIGIN?.trim() || 'https://planeat-1.onrender.com'
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.port && !url.username && !url.password &&
        url.pathname === '/' && !url.search && !url.hash) return url.origin
  } catch {}
  return null
}
const configured = () =>
  Boolean(process.env.RESEND_API_KEY && process.env.MATKNYT_EMAIL_FROM && appOrigin())
const validPassword = (value) =>
  typeof value === 'string' &&
  [...value].length >= 15 &&
  Boolean(value.trim()) &&
  !bcrypt.truncates(value)

async function sendLink(email, kind, language) {
  const reset = kind === 'reset'
  const lifetime = reset ? 30 * minute : 24 * 60 * minute
  const token = randomBytes(32).toString('hex')
  const hash = kind + 'Hash',
    expires = kind + 'Expires'
  const query = { email }
  if (!reset) query.emailVerified = { $ne: true }
  const now = Date.now()
  await User.updateOne(
    {
      ...query,
      $or: [{ mailWindow: null }, { mailWindow: { $lte: new Date(now) } }],
    },
    { $set: { mailWindow: new Date(now + 60 * minute), mailCount: 0 } }
  )
  const user = await User.findOneAndUpdate(
    {
      ...query,
      mailCount: { $lt: 5 },
      $or: [
        { [expires]: null },
        { [expires]: { $lte: new Date(now + lifetime - minute) } },
      ],
    },
    {
      $set: { [hash]: digest(token), [expires]: new Date(now + lifetime) },
      $inc: { mailCount: 1 },
    }
  )
  if (!user) return false
  const en = /^en\b/i.test(language||'')
  const title = en ? (reset?'Reset your password':'Verify your email address') : reset ? 'Återställ ditt lösenord' : 'Bekräfta din e-postadress'
  // Never construct a password link from an incoming Host header.
  const link = appOrigin() + '/matknyt/#' + kind + '=' + token
  const text = en ? [title+' for Matknyt',link,'This single-use link expires in '+(reset?'30 minutes.':'24 hours.'),'If you did not request this, you can ignore this email.'].join('\n\n') : [
    title + ' för Matknyt',
    link,
    'Länken gäller i ' +
      (reset ? '30 minuter' : '24 timmar') +
      ' och kan bara användas en gång.',
    'Om du inte har bett om detta kan du ignorera mejlet.',
  ].join('\n\n')
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: 'Bearer ' + process.env.RESEND_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.MATKNYT_EMAIL_FROM,
        to: [email],
        subject: title + ' · Matknyt',
        text,
      }),
    })
    if (!response.ok) throw new Error('Rejected')
    return true
  } catch {
    await User.updateOne(
      { email, [hash]: digest(token) },
      { $unset: { [hash]: 1, [expires]: 1 } }
    )
    throw new Error('Delivery failed')
  }
}
function queue(email, kind, language) {
  if (configured())
    require('../moveGate').track(()=>sendLink(email, kind, language)).catch(() =>
      console.warn('Account email unavailable.')
    )
}
function install(router, auth, validEmail) {
  router.get('/email-status', (_req, res) =>
    res.json({ enabled: configured() })
  )
  router.post('/forgot-password', (req, res) => {
    if (!configured()) return res.sendStatus(503)
    const email = req.body?.email
    if (typeof email !== 'string' || !validEmail(email.trim().toLowerCase()))
      return res.sendStatus(400)
    // Return before account lookup and delivery, even for an unknown address.
    queue(email.trim().toLowerCase(), 'reset', req.get('accept-language'))
    res.status(202).json({ accepted: true })
  })
  router.post('/resend-verification', auth, async (req, res) => {
    if (!configured()) return res.sendStatus(503)
    try {
      if (!(await sendLink(req.user.email, 'verify',req.get('accept-language'))))
        return res.sendStatus(429)
      res.json({ accepted: true })
    } catch {
      res.sendStatus(503)
    }
  })
  for (const kind of ['reset', 'verify']) {
    const reset = kind === 'reset'
    router.post(
      reset ? '/reset-password' : '/verify-email',
      async (req, res) => {
        const { token, password } = req.body || {}
        if (typeof token !== 'string' || !/^[0-9a-f]{64}$/.test(token))
          return res.sendStatus(400)
        const query = {
          [kind + 'Hash']: digest(token),
          [kind + 'Expires']: { $gt: new Date() },
        }
        const update = {
          $set: { emailVerified: true },
          $unset: { verifyHash: 1, verifyExpires: 1 },
        }
        if (reset) {
          if (!validPassword(password)) return res.sendStatus(422)
          if (!(await User.exists(query))) return res.sendStatus(400)
          // findOneAndUpdate bypasses pre-save hashing. Consume once atomically.
          update.$set.password = await bcrypt.hash(password, 10)
          update.$inc = { sessionVersion: 1 }
          Object.assign(update.$unset, { resetHash: 1, resetExpires: 1 })
          query.resetExpires.$gt = new Date()
        }
        const user = await User.findOneAndUpdate(query, update)
        if (!user) return res.sendStatus(400)
        if (reset) {
          await require('mongoose').model('MatknytPushDevice').deleteMany({userId:user._id})
          await reserveLogin.clear(user.email)
        }
        res.json({ ok: true })
      }
    )
  }
}
module.exports = { install, queue, configured, validPassword }
