import mongoose from 'mongoose'

// Only disposable standalone loopback databases. Never follow replica discovery.
export function testTarget(uri) {
  const match = /^mongodb:\/\/(localhost|127\.0\.0\.1):(\d{1,5})\/([a-z0-9_]+_test)$/.exec(uri || '')
  if (process.env.NODE_ENV !== 'test' || !match)
    throw Error('Use an isolated local MongoDB URI ending in _test')
  return { host: match[1], port: Number(match[2]), name: match[3] }
}

let client
export async function connectTestDatabase() {
  const uri = process.env.DB_CONNECTION_STRING
  testTarget(uri)
  if (mongoose.connection.readyState !== 0) throw Error('Unexpected existing connection')
  await mongoose.connect(uri, { directConnection: true })
  client = mongoose.connection.getClient()
}

/**
 * Clears every collection in the current test database connection.
 *
 * @returns {Promise<void>}
 */
export async function clearDatabase() {
  if (mongoose.connection.readyState === 1) {
    const db = mongoose.connection
    const target = testTarget(process.env.DB_CONNECTION_STRING)
    if (!client || db.getClient() !== client || db.name !== target.name ||
        db.port !== target.port || db.host !== target.host)
      throw Error('Refusing to clear an unverified database')
    const collections = mongoose.connection.collections

    for (const key in collections) {
      await collections[key].deleteMany({})
    }

    console.log('ðŸ—‘ï¸ Database cleared')
  }
}

/**
 * Closes the active database connection at the end of integration tests.
 *
 * @returns {Promise<void>}
 */
export async function closeDatabase() {
  if (mongoose.connection.readyState === 1) {
    await mongoose.connection.close()
    console.log('ðŸ”Œ Database connection closed')
  }
}
