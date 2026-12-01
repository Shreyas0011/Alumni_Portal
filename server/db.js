import dns from 'node:dns';
import mongoose from 'mongoose';

let memoryServer = null;

/**
 * Connects to MongoDB.
 * - MONGODB_URI (local mongod, Docker, or MongoDB Atlas) is the normal path.
 * - USE_MEMORY_DB=true spins up a throwaway in-memory mongod for quick local
 *   trials when MongoDB isn't installed. Data is lost when the server stops.
 */
export async function connectDB() {
  let uri = (process.env.MONGODB_URI || process.env.MONGO_URI)?.trim().replace(/^['"]|['"]$/g, '');

  if (process.env.USE_MEMORY_DB === 'true') {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri('overall360');
    console.log('[db] Using in-memory MongoDB (data resets on restart)');
  }

  // Optional: some networks' DNS can't resolve MongoDB Atlas "mongodb+srv"
  // addresses from Node. DNS_SERVERS=8.8.8.8,1.1.1.1 uses public resolvers.
  if (process.env.DNS_SERVERS) {
    dns.setServers(process.env.DNS_SERVERS.split(',').map((s) => s.trim()).filter(Boolean));
  }

  if (!uri) {
    throw new Error('MONGODB_URI is not set. Add MONGODB_URI in Render Environment Variables or server/.env.');
  }

  // If the connection string omits a database name (e.g. ends with `.mongodb.net/`),
  // default to `overall360` instead of MongoDB's fallback `test` database.
  const options = {
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 45000,
    maxPoolSize: 10,
  };
  try {
    const parsed = new URL(uri);
    const pathDb = parsed.pathname.replace(/^\/+|\/+$/g, '');
    if (!pathDb) {
      options.dbName = process.env.MONGODB_DB_NAME || 'overall360';
    }
    console.log(`[db] Connecting to MongoDB host "${parsed.host}" (db: "${pathDb || options.dbName}")...`);
  } catch {
    if (process.env.MONGODB_DB_NAME) {
      options.dbName = process.env.MONGODB_DB_NAME;
    }
    console.log('[db] Connecting to MongoDB...');
  }

  // Portal collections use flexible schemas, so filters on fields like `email`
  // must not be stripped by strictQuery.
  mongoose.set('strictQuery', false);
  await mongoose.connect(uri, options);
  console.log(`[db] Connected to MongoDB database "${mongoose.connection.name}"`);
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) await memoryServer.stop();
}
