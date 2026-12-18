const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    sessionVersion: { type: Number, default: 0 },
    emailVerified: { type: Boolean, default: false },
    resetHash: { type: String, select: false, index: true, sparse: true },
    resetExpires: { type: Date, select: false },
    verifyHash: { type: String, select: false, index: true, sparse: true },
    verifyExpires: { type: Date, select: false },
    mailWindow: { type: Date, select: false },
    mailCount: { type: Number, select: false },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Password hashing lives in the model so registration and later password updates share the same protection.
userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 10);
});

module.exports = mongoose.model('User', userSchema);
