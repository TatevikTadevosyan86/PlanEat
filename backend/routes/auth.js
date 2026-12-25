const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const auth = require('../middleware/auth');
const reserveLogin = require('../middleware/loginAttempts');

function validEmail(email) {
  if (!email || email.length > 254 || /[\s\x00-\x1f\x7f]/.test(email)) return false;
  const [local, domain, extra] = email.split('@');
  if (!local || !domain || extra !== undefined || local.length > 64) return false;
  if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local) || /^\.|\.$|\.\./.test(local)) return false;
  return domain.includes('.') && domain.split('.').every(label =>
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

const mail = require('./accountMail');
mail.install(router,auth,validEmail);
require('./accountPrivacy')(router);

// Creates a new user account after validating basic registration input.
router.post('/register', async (req, res, next) => {
  try {
    const { email, password, name } = req.body || {};
    if ([email, password, name].some(value => typeof value !== 'string')) {
      return res.status(400).json({ message: 'Invalid registration details.' });
    }

    const normalizedEmail = email?.trim().toLowerCase();
    const trimmedName = name?.trim();

    if (!validEmail(normalizedEmail) || !trimmedName || trimmedName.length > 80 ||
        /[\x00-\x1f\x7f]/.test(trimmedName)) {
      return res.status(400).json({
        message: 'Enter a valid email and a name of up to 80 characters.',
      });
    }

    // bcrypt silently truncates after 72 UTF-8 bytes.
    if (!mail.validPassword(password)) {
      return res.status(400).json({
        message: 'Use at least 15 characters and at most 72 UTF-8 bytes.',
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: 'User with this email already exists.',
      });
    }

    const user = await User.create({
      email: normalizedEmail,
      password,
      name: trimmedName,
    });

    mail.queue(user.email,'verify',req.get('accept-language'));
    res.status(201).json({
      message: 'User created successfully.',
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        emailVerified: user.emailVerified,
        emailEnabled: mail.configured(),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Authenticates a user and returns a JWT plus the public user payload.
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Invalid login details.' });
    }

    const normalizedEmail = email?.trim().toLowerCase();

    if (!validEmail(normalizedEmail) || !password || bcrypt.truncates(password)) {
      return res.status(400).json({
        message: 'Email and password are required.',
      });
    }

    const clearAttempts = await reserveLogin(normalizedEmail, res);
    if (!clearAttempts) return;
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    await clearAttempts();
    const token = jwt.sign(
      {
        userId: user._id,
        sessionVersion: user.sessionVersion,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '7d',
      }
    );

    res.json({
      message: 'Login successful.',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        emailVerified: user.emailVerified,
        emailEnabled: mail.configured(),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Returns the currently authenticated user for frontend session restoration.
router.get('/me', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found.',
      });
    }

    res.json({
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        emailVerified: user.emailVerified,
        emailEnabled: mail.configured(),
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
