const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const ingredientRoutes = require('./routes/ingredients');
const mealPlanRoutes = require('./routes/mealPlans');
const recipeRoutes = require('./routes/recipes');
const authRoutes = require('./routes/auth');
const catalog = require('./routes/catalog');
const push = require('./routes/push');

dotenv.config();

const app = express();
const move = require('./moveGate')
const moving = process.env.RENDER === 'true' && process.env.NODE_ENV !== 'test'
if(moving)app.use('/api', (req,res,next)=>req.path==='/health'?next():move.gate(req,res,next))
app.disable('x-powered-by');
app.use((req,res,next) => {
  res.set({
    'X-Content-Type-Options':'nosniff',
    'Referrer-Policy':'no-referrer',
    'X-Frame-Options':'DENY',
    'Permissions-Policy':/^\/matknyt\/(index\.html)?$/.test(req.path)
      ? 'microphone=(self), geolocation=()' : 'microphone=(), geolocation=()'
  });
  if (req.secure || process.env.RENDER === 'true')
    res.set('Strict-Transport-Security','max-age=31536000');
  if (req.path.startsWith('/api/')) res.set('Cache-Control','no-store');
  next();
});
const port = Number(process.env.PORT) || 5000;
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',');

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use('/api/sync', require('./routes/sync'));
app.use('/api/catalog', catalog.router);
app.use('/api/push',push.router);
app.use('/matknyt', express.static(require('node:path').join(__dirname, 'public/matknyt'), {
  setHeaders(res) {
    res.set('Cache-Control', 'no-cache');
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: https://planeat-1.onrender.com; connect-src 'self'; worker-src 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'");
  },
}));
app.use('/api/auth', express.json({ limit: '8kb' }));
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    message: 'PlanEat backend is running.',
  });
});

// Lightweight health endpoint used by local checks, deployment smoke tests, and integration tests.
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'not_connected',
  });
});

app.use('/api/ingredients', ingredientRoutes);
app.use('/api/meal-plans', mealPlanRoutes);
app.use('/api/recipes', recipeRoutes);
app.use('/api/auth', authRoutes);

app.get('/api/db-status', (_req, res) => {
  const dbState = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.json({
    status: states[dbState] || 'unknown',
    readyState: dbState,
  });
});

// Explicit 404 handler keeps unknown routes consistent for both frontend debugging and API tests.
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found.',
  });
});

app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') {
    return res.status(err.type === 'entity.too.large' ? 413 : 400)
      .json({ message: 'Invalid request body.' });
  }
  console.error('Unhandled API request error.');
  res.status(500).json({
    message: 'Internal server error.',
  });
});

/**
 * Connects the backend to MongoDB when a connection string is configured.
 *
 * @returns {Promise<void>}
 */
async function connectToDatabase() {
  const mongoUri = process.env.DB_CONNECTION_STRING;

  if (!mongoUri) {
    console.warn('DB_CONNECTION_STRING is not set. Starting server without MongoDB.');
    return;
  }

  let destination=false
  if(moving){
    const probe=new mongoose.mongo.MongoClient(mongoUri,{serverSelectionTimeoutMS:5000})
    try{destination=await move.state(probe)==='complete'}finally{await probe.close()}
  }
  await mongoose.connect(mongoUri, {
    ...(moving?{dbName:destination?'matknyt':'test'}:{}),
    serverSelectionTimeoutMS: 5000,
  });
  await catalog.initialize();
  await push.initialize();
  if(moving&&!destination){
    const watch=setInterval(async()=>{
      try{if(await move.poll(mongoose))clearInterval(watch)}
      catch{console.warn('Database move check deferred')}
    },4000)
    watch.unref()
  }
  console.log('MongoDB connected successfully.');
}

let server;

/**
 * Starts the API after the database layer has had a chance to initialize.
 *
 * @returns {Promise<void>}
 */
async function startServer() {
  try {
    await connectToDatabase();

    const tick=()=>move.track(()=>push.dispatch()).catch(()=>console.warn('Reminder check deferred'));
    setInterval(tick,60000).unref();
    tick();
    server = app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to start backend. Check database and service configuration.');
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { app, server, connectToDatabase, startServer };
