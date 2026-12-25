const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Verifies JWT access tokens and attaches the authenticated user payload to the request.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 * @returns {void}
 */
async function auth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Authorization token is required.',
    });
  }

  const token = authHeader.split(' ')[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token.',
    });
  }
  if (typeof decoded.userId !== 'string' || !/^[a-f0-9]{24}$/i.test(decoded.userId))
    return res.sendStatus(401);
  const account = await User.findById(decoded.userId).select('email sessionVersion');
  if (!account) {
    res.set('X-Matknyt-Account','removed')
    return res.sendStatus(401)
  }
  if (account.sessionVersion !== (decoded.sessionVersion ?? 0))
    return res.status(401).json({ message: 'Invalid or expired token.' });
  req.user = { userId: decoded.userId, email: account.email, sessionVersion: decoded.sessionVersion ?? 0 };
  next();
}

module.exports = auth;
