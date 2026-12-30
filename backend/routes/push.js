const express = require('express')
const mongoose = require('mongoose')
const crypto = require('node:crypto')
const webpush = require('web-push')
const router = express.Router()
const authenticate = require('../middleware/auth')
const Keys = mongoose.model(
  'MatknytPushKeys',
  new mongoose.Schema({ _id: String, publicKey: String, privateKey: String })
)
const Device = mongoose.model(
  'MatknytPushDevice',
  new mongoose.Schema({
    _id: String,
    userId: {type:mongoose.Schema.Types.ObjectId,index:true},
    sessionVersion: Number,
    secret: String,
    subscription: Object,
    events: [Date],
    lastTest: Date,
    previewPrep: Date,
    previewThaw: Date,
    lease: Date,
    expires: { type: Date, expires: 0 },
  })
)
const hash = (s) => crypto.createHash('sha256').update(s).digest('hex')
const minute = 60000
let keys
async function initialize() {
  await Device.init()
  keys = await Keys.findOneAndUpdate(
    { _id: 'web' },
    { $setOnInsert: webpush.generateVAPIDKeys() },
    { upsert: true, returnDocument: 'after' }
  ).lean()
}
function subscriptionOK(sub) {
  try {
    if (typeof sub.endpoint !== 'string' || sub.endpoint.length > 2048)
      return false
    const u = new URL(sub.endpoint)
    if (
      u.protocol !== 'https:' ||
      u.port ||
      u.username ||
      u.password ||
      u.hash ||
      u.href !== sub.endpoint
    )
      return false
    if (
      ![
        'web.push.apple.com',
        'fcm.googleapis.com',
        'updates.push.services.mozilla.com',
        'push.services.mozilla.com',
      ].includes(u.hostname)
    )
      return false
    if (
      u.hostname === 'fcm.googleapis.com' &&
      !/^\/(fcm\/send|wp\/|wp$)/.test(u.pathname)
    )
      return false
    if (
      !/^[a-zA-Z0-9_-]{22}={0,2}$/.test(sub.keys.auth) ||
      !/^[a-zA-Z0-9_-]{87}=?$/.test(sub.keys.p256dh)
    )
      return false
    return (
      crypto.ECDH.convertKey(
        Buffer.from(sub.keys.p256dh, 'base64url'),
        'prime256v1'
      ).length === 65
    )
  } catch {
    return false
  }
}
const stockholm = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Stockholm',
  hour: '2-digit',
  minute: '2-digit',
  weekday: 'short',
})
function kind(date) {
  const parts = Object.fromEntries(
    stockholm.formatToParts(date).map((p) => [p.type, p.value])
  )
  if (parts.minute !== '00') return null
  const weekend = /^(lör|sön)/.test(parts.weekday)
  return weekend && parts.hour === '15'
    ? 'prep'
    : parts.hour === '18'
      ? 'thaw'
      : null
}
async function send(device, tag, preview = false, due) {
  // Check again at delivery, including jobs claimed before a reset or deletion.
  if (!device.expires || device.expires <= new Date()) throw Object.assign(Error('Expired'),{statusCode:410})
  if (device.userId) {
    const owner = await mongoose.model('User').findById(device.userId).select('sessionVersion')
    if (!owner || (owner.sessionVersion || 0) !== (device.sessionVersion || 0))
      throw Object.assign(Error('Revoked'),{statusCode:410})
  }
  const payload = JSON.stringify({
    ...(tag === 'thaw' && due ? { at: +due } : {}),
    tag: preview ? 'preview-' + tag : tag,
    body:
      (preview ? 'TEST · ' : '') +
      {
        prep: 'Dags att förbereda köttet. Öppna helgplanen för mängder och infrysning.',
        thaw: 'Flytta morgondagens portion från frysen till kylen. Se middagen på Hem.',
        test: 'Notiser fungerar! Du får en påminnelse när det är dags att förbereda eller tina.',
      }[tag],
  })
  await webpush.sendNotification(device.subscription, payload, {
    TTL: preview || tag === 'test' ? 120 : 3600,
    timeout: 10000,
    urgency: 'normal',
    vapidDetails: {
      subject: 'https://planeat-1.onrender.com/matknyt/',
      publicKey: keys.publicKey,
      privateKey: keys.privateKey,
    },
  })
}
let running = false,
  last = 0
async function dispatch() {
  if (!keys || running || Date.now() - last < 30000) return
  running = true
  last = Date.now()
  try {
    const now = new Date(Date.now()),
      earliest = new Date(+now - 120 * minute)
    const previewWindow = { $gt: new Date(+now - 5 * minute), $lte: now }
    for (let i = 0; i < 100; i++) {
      const d = await Device.findOneAndUpdate(
        {
          lease: { $lte: now },
          $or: [
            { events: { $elemMatch: { $gt: earliest, $lte: now } } },
            { previewPrep: previewWindow },
            { previewThaw: previewWindow },
          ],
        },
        { $set: { lease: new Date(Date.now() + 90000) } },
        { returnDocument: 'after' }
      ).lean()
      if (!d) break
      const due = d.events.find((e) => e > earliest && e <= now)
      try {
        const preview = ['previewPrep', 'previewThaw'].find(
          (field) => d[field] > previewWindow.$gt && d[field] <= now
        )
        if (due) {
          await send(d, kind(due), false, due)
          await Device.updateOne(
            { _id: d._id },
            { $pull: { events: due }, $set: { lease: new Date(0) } }
          )
        } else if (preview) {
          await send(d, preview === 'previewPrep' ? 'prep' : 'thaw', true)
          await Device.updateOne(
            { _id: d._id, [preview]: d[preview] },
            { $unset: { [preview]: 1 }, $set: { lease: new Date(0) } }
          )
        }
      } catch (err) {
        if ([404, 410].includes(err.statusCode))
          await Device.deleteOne({ _id: d._id, expires: d.expires })
        else console.warn('Push delivery deferred', err.statusCode || 'network')
      }
    }
  } finally {
    running = false
  }
}
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
})
router.get('/key', (req, res) =>
  keys ? res.json({ publicKey: keys.publicKey }) : res.sendStatus(503)
)
// Wake-up requests can only deliver already-due reminders. No caller-supplied messages or recipients.
router.post('/due', async (req, res) => {
  await dispatch()
  res.sendStatus(204)
})
router.use(express.json({ limit: '6kb' }))
const limits = new Map()
router.use((req, res, next) => {
  const addr = req.get('x-forwarded-for')?.split(',').at(-1)?.trim() || req.ip
  const now = Date.now()
  for (const [k, v] of limits) if (v.until < now) limits.delete(k)
  if (!limits.has(addr)) limits.set(addr, { n: 0, until: now + minute })
  if (++limits.get(addr).n > 60) return res.sendStatus(429)
  const { subscription: sub, secret } = req.body || {}
  if (
    !subscriptionOK(sub) ||
    typeof secret !== 'string' ||
    !/^([0-9a-f-]{36})$/.test(secret)
  )
    return res.sendStatus(400)
  req.device = { _id: hash(sub.endpoint), secret: hash(secret) }
  next()
})
router.post('/save', (req,res,next)=>req.headers.authorization ? authenticate(req,res,next) : next(), async (req, res) => {
  const {
    events,
    subscription: {
      endpoint,
      keys: { auth, p256dh },
    },
  } = req.body
  if (
    !Array.isArray(events) ||
    events.length > 14 ||
    events.some(
      (t) =>
        !Number.isSafeInteger(t) ||
        t % minute ||
        t < Date.now() - minute ||
        t > Date.now() + 15 * 86400000 ||
        !kind(new Date(t))
    )
  )
    return res.sendStatus(400)
  try {
    await Device.updateOne(
      req.device,
      {
        $set: {
          ...(req.user ? {userId:req.user.userId,sessionVersion:req.user.sessionVersion} : {}),
          subscription: { endpoint, keys: { auth, p256dh } },
          events: [...new Set(events)].map((t) => new Date(t)),
          expires: new Date(Date.now() + 30 * 86400000),
        },
        $setOnInsert: { lease: new Date(0) },
      },
      { upsert: true }
    )
    res.sendStatus(204)
  } catch (e) {
    if (e.code === 11000) return res.sendStatus(403)
    throw e
  }
})
router.post('/remove', async (req, res) => {
  await Device.deleteOne(req.device)
  res.sendStatus(204)
})
router.post('/preview', async (req, res) => {
  const now = Date.now()
  const d = await Device.findOneAndUpdate(
    {
      ...req.device,
      $or: [
        { previewThaw: { $exists: false } },
        { previewThaw: { $lt: new Date(now - 5 * minute) } },
      ],
    },
    {
      $set: {
        previewPrep: new Date(now + minute),
        previewThaw: new Date(now + 3 * minute),
      },
    }
  )
  if (!d) return res.sendStatus(409)
  res.sendStatus(204)
})
router.post('/test', async (req, res) => {
  const d = await Device.findOneAndUpdate(
    {
      ...req.device,
      $or: [
        { lastTest: { $exists: false } },
        { lastTest: { $lt: new Date(Date.now() - minute) } },
      ],
    },
    { $set: { lastTest: new Date() } },
    { returnDocument: 'after' }
  ).lean()
  if (!d) return res.sendStatus(429)
  try {
    await send(d, 'test')
    res.sendStatus(204)
  } catch (err) {
    res.sendStatus([404, 410].includes(err.statusCode) ? 410 : 502)
  }
})
router.use((err, req, res, next) =>
  res.sendStatus(err.status === 413 ? 413 : err.status === 400 ? 400 : 503)
)
module.exports = { router, initialize, dispatch }
