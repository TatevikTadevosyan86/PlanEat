const mongoose = require('mongoose');
const { createHash } = require('node:crypto');

const Attempt = mongoose.model('LoginAttempt', new mongoose.Schema({
  _id: String,
  count: Number,
  expiresAt: { type: Date, expires: 0 },
}));

// Reserve before bcrypt so concurrent requests cannot bypass the limit.
async function reserveLogin(email, res) {
  const _id = createHash('sha256').update(email).digest('hex');
  const now = new Date();
  // TTL cleanup is asynchronous. Ignore expired limits immediately.
  await Attempt.deleteOne({ _id, expiresAt: { $lte: now } });
  const attempt = await Attempt.findOneAndUpdate(
    { _id },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(+now + 15 * 60000) } },
    { upsert: true, returnDocument: 'after' }
  );
  if (attempt.count > 10) {
    res.set('Retry-After', String(Math.max(1, Math.ceil((attempt.expiresAt - Date.now()) / 1000))));
    res.status(429).json({ message: 'Too many login attempts. Try again later.' });
    return null;
  }
  return () => Attempt.deleteOne({ _id, expiresAt: attempt.expiresAt });
}

reserveLogin.clear = email => Attempt.deleteOne({
  _id: createHash('sha256').update(email).digest('hex'),
});
module.exports = reserveLogin;
