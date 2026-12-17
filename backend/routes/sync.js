const express = require('express')
const mongoose = require('mongoose')
const auth = require('../middleware/auth')
const User = require('../models/User')

// Keep related recipe indices, stock lots and weekly reservations together.
// The user's id is the unique key, including for two simultaneous first writes.
const State = mongoose.model(
  'MatknytState',
  new mongoose.Schema(
    {
      _id: mongoose.Schema.Types.ObjectId,
      revision: Number,
      payload: String,
      updatedAt: Date,
    },
    { versionKey: false }
  )
)
const router = express.Router()
router.use(auth, async (req, res, next) => {
  res.set('Cache-Control', 'no-store')
  if (!(await User.exists({ _id: req.user.userId }))) return res.sendStatus(401)
  next()
})
router.use('/family', require('./family')(valid))
router.get('/', async (req, res) => {
  const state = await State.findById(req.user.userId).lean()
  if (!state) return res.json({ revision: 0, state: null })
  if (req.query.since === String(state.revision)) return res.status(204).end()
  res.json({
    revision: state.revision,
    updatedAt: state.updatedAt,
    state: JSON.parse(state.payload),
  })
})

function valid(s) {
  if (
    !s ||
    ![
      'personal',
      'stock',
      'extras',
      'sources',
      'allergy',
      'avoid',
      'plan',
      'bought',
    ].every((k) => Array.isArray(s[k]))
  )
    return false
  if (!s.weeks || typeof s.weeks !== 'object' || Array.isArray(s.weeks))
    return false
  return (
    s.personal.every(
      (r) =>
        r === null || (typeof r?.title === 'string' && Array.isArray(r.items))
    ) &&
    s.stock.every(
      (item) => typeof item?.name === 'string' && Number.isFinite(item.q)
    ) &&
    Object.entries(s.weeks).every(
      ([day, w]) =>
        /^\d{4}-\d{2}-\d{2}$/.test(day) &&
        Array.isArray(w?.plan) &&
        Array.isArray(w.sources) &&
        Array.isArray(w.selected)
    )
  )
}
router.put('/', express.json({ limit: '2mb' }), async (req, res) => {
  const { revision, state } = req.body || {}
  if (!Number.isSafeInteger(revision) || revision < 0 || !valid(state))
    return res.sendStatus(400)
  const update = {
    payload: JSON.stringify(state),
    updatedAt: new Date(),
    revision: revision + 1,
  }
  const _id = req.user.userId
  try {
    if (!revision) await State.create({ _id, ...update })
    else {
      const result = await State.updateOne({ _id, revision }, { $set: update })
      if (!result.matchedCount) return res.sendStatus(409)
    }
    res.json({ revision: update.revision, updatedAt: update.updatedAt })
  } catch (error) {
    if (error.code === 11000) return res.sendStatus(409)
    throw error
  }
})
router.use((err, req, res, next) => {
  if ([400, 413].includes(err.status)) return res.sendStatus(err.status)
  next(err)
})
module.exports = router
