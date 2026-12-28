const crypto = require('node:crypto')
const express = require('express')
const mongoose = require('mongoose')
const User = require('../models/User')
const id = mongoose.Schema.Types.ObjectId
// Membership and the versioned snapshot live in the same document. Even an
// in-flight write must still match membership when MongoDB applies it.
const Family = mongoose.model(
  'MatknytFamily',
  new mongoose.Schema(
    {
      owner: { type: id, required: true },
      members: { type: [id], unique: true },
      inviteHash: String,
      expires: Date,
      revision: { type: Number, default: 0 },
      payload: String,
      updatedAt: Date,
    },
    { versionKey: false }
  )
)
const hash = (code) => crypto.createHash('sha256').update(code).digest('hex')
const validId = (x) => typeof x === 'string' && /^[a-f0-9]{24}$/.test(x)

module.exports = (valid) => {
  const router = express.Router()
  router.get('/', async (req, res) => {
    const me = req.user.userId
    const family = await Family.findOne({ members: me })
      .select('members owner')
      .lean()
    if (!family) return res.json({ family: null })
    const members = await User.find({ _id: { $in: family.members } })
      .select('name')
      .lean()
    res.json({
      family: {
        id: family._id,
        owner: family.owner,
        members: members.map((u) => ({ id: u._id, name: u.name })),
      },
    })
  })
  router.post('/', express.json({ limit: '2mb' }), async (req, res) => {
    const me = req.user.userId
    const { action, code, member, familyId } = req.body || {}
    try {
      if (action === 'create') {
        // Create the workspace and its first revision together, before invitations.
        const seed = req.body.state
        if (seed !== undefined && (!valid(seed) || !safe(seed)))
          return res.sendStatus(400)
        const family = await Family.create({
          owner: me,
          members: [me],
          ...(seed
            ? {
                revision: 1,
                payload: JSON.stringify(seed),
                updatedAt: new Date(),
              }
            : {}),
        })
        return res.status(201).json({ id: family._id })
      }
      if (action === 'join') {
        if (typeof code !== 'string' || !/^[a-f0-9]{32}$/.test(code))
          return res.sendStatus(400)
        const family = await Family.findOneAndUpdate(
          {
            inviteHash: hash(code),
            expires: { $gt: new Date() },
            members: { $ne: me },
            'members.9': { $exists: false },
          },
          { $addToSet: { members: me }, $unset: { inviteHash: 1, expires: 1 } },
          { returnDocument: 'after' }
        )
        if (!family) return res.sendStatus(410)
        return res.json({ id: family._id })
      }
      if (!validId(familyId)) return res.sendStatus(400)
      const owner = { _id: familyId, owner: me }
      const revoke = { $unset: { inviteHash: 1, expires: 1 } }
      let result
      if (action === 'invite') {
        const secret = crypto.randomBytes(16).toString('hex')
        result = await Family.updateOne(
          { ...owner, 'members.9': { $exists: false } },
          {
            $set: {
              inviteHash: hash(secret),
              expires: new Date(Date.now() + 86400000),
            },
          }
        )
        if (result.matchedCount) return res.json({ code: secret })
      } else if (action === 'revoke')
        result = await Family.updateOne(owner, revoke)
      else if (action === 'leave')
        result = await Family.updateOne(
          { _id: familyId, members: me, owner: { $ne: me } },
          { $pull: { members: me } }
        )
      else if (action === 'remove' && validId(member) && member !== me)
        result = await Family.updateOne(
          { ...owner, members: member },
          { ...revoke, $pull: { members: member } }
        )
      else if (action === 'delete') {
        const removed = await Family.deleteOne({
          ...owner,
          members: { $size: 1 },
        })
        return res.sendStatus(removed.deletedCount ? 204 : 403)
      } else return res.sendStatus(400)
      res.sendStatus(result.matchedCount ? 204 : 403)
    } catch (error) {
      if (error.code === 11000) return res.sendStatus(409)
      throw error
    }
  })
  router.use('/:id', (req, res, next) => {
    if (!validId(req.params.id)) return res.sendStatus(400)
    req.membership = { _id: req.params.id, members: req.user.userId }
    next()
  })
  router.get('/:id', async (req, res) => {
    const family = await Family.findOne(req.membership)
      .select('payload revision updatedAt')
      .lean()
    if (!family) return res.sendStatus(403)
    if (family.revision && String(family.revision) === req.query.since)
      return res.status(204).end()
    res.json({
      revision: family.revision,
      state: family.payload ? JSON.parse(family.payload) : null,
      updatedAt: family.updatedAt,
    })
  })
  router.put('/:id', express.json({ limit: '2mb' }), async (req, res) => {
    const { revision, state } = req.body || {}
    if (
      !Number.isSafeInteger(revision) ||
      revision < 0 ||
      !valid(state) ||
      !safe(state)
    )
      return res.sendStatus(400)
    // Older clients can retry a stale snapshot with a newer revision.
    // Removing an allergy requires knowledge of the original selection.
    const current = await Family.findOne({ ...req.membership, revision }).select('payload').lean()
    if (!current)
      return res.sendStatus((await Family.exists(req.membership)) ? 409 : 403)
    const previous = JSON.parse(current.payload).allergy || []
    const next = state.allergy ?? []
    if (!Array.isArray(next) || !next.every(item => typeof item === 'string'))
      return res.sendStatus(400)
    if (previous.some(item => !next.includes(item)) &&
        JSON.stringify(req.body.baseAllergy) !== JSON.stringify(previous))
      return res.sendStatus(409)
    const result = await Family.updateOne(
      { ...req.membership, revision },
      {
        $inc: { revision: 1 },
        $set: { payload: JSON.stringify(state), updatedAt: new Date() },
      }
    )
    if (!result.matchedCount)
      return res.sendStatus((await Family.exists(req.membership)) ? 409 : 403)
    res.json({ revision: revision + 1 })
  })
  return router
}

// Data from another account must never introduce markup in the shared UI.
function safe(value, depth = 0) {
  if (depth > 15) return false
  if (typeof value === 'string') return !/[<>]/.test(value)
  if (!value || typeof value !== 'object') return true
  return Object.entries(value).every(
    ([k, v]) =>
      !['__proto__', 'constructor', 'prototype'].includes(k) &&
      !/[<>]/.test(k) &&
      safe(v, depth + 1)
  )
}
