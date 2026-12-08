import { type Db, MongoClient } from 'mongodb'

/**
 * MongoDB Connection Module
 *
 * This module is SERVER-SIDE ONLY — the `.server.ts` suffix provides
 * TanStack Start import protection, preventing it from being bundled
 * into client code.
 */

console.log('MongoDB module loading …')

/** Single shared MongoClient for the whole server process (a connection-pool singleton). */
let client: MongoClient
/** Set when config resolution fails; surfaced through {@link db}. */
let configError: Error | null = null

try {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not set')
  }

  console.log('MongoDB config loaded:', uri.split('@')[1]?.split('.')[0])

  client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 10000,
  })
} catch (error) {
  configError = error as Error
  console.error('Failed to load MongoDB config:', error)
  // Create a dummy client that will fail on connection
  client = null as unknown as MongoClient
}

// Track connection state
/** Whether {@link client} has an open connection; guards {@link db} and gates re-init. */
let isConnected = false
/** Most recent connect/config failure, or `null` once a connection succeeds. */
let connectionError: Error | null = configError

/**
 * Opens the shared client connection. No-op if already connected or if config
 * failed. On connect failure it schedules itself to retry after 5s, so the
 * module keeps trying to come up without blocking module load.
 */
async function initializeConnection() {
  if (isConnected) return

  if (configError || !client) {
    console.error(
      'Cannot initialize MongoDB - config error:',
      configError?.message,
    )
    return
  }

  try {
    await client.connect()
    isConnected = true
    connectionError = null
    console.log('MongoDB connection established successfully')
  } catch (error) {
    connectionError = error as Error
    console.error('Failed to connect to MongoDB:', error)
    setTimeout(() => {
      isConnected = false
      initializeConnection()
    }, 5000)
  }
}

// Initialize connection on module load
initializeConnection()

/**
 * Closes the MongoDB client connection.
 */
export async function closeDatabaseConnection() {
  console.log('Closing database connection …')
  try {
    await client.close()
    isConnected = false
    console.log('Database connection closed successfully.')
  } catch (error) {
    console.error('Error closing database connection:', error)
  }
}

/**
 * Database connection factory - Returns the database instance.
 *
 * @param databaseName - The name of the database to access (defaults to MONGODB_DB_NAME)
 * @returns The MongoDB database instance
 */
export function db(databaseName = process.env.MONGODB_DB_NAME): Db {
  if (!isConnected && connectionError) {
    throw new Error(
      `MongoDB connection not available: ${connectionError.message}`,
    )
  }
  return client.db(databaseName)
}
