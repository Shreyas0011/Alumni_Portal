import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { connectDB, disconnectDB } from './db.js';
import { seedIfEmpty, migrateData } from './seed.js';
import authRoutes from './routes/auth.js';
import dataRoutes from './routes/data.js';
import socialRoutes from './routes/social.js';

dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });

const app = express();
// Behind a host's proxy (Render etc.): use the visitor's address for req.ip
app.set('trust proxy', 1);
const PORT = Number(process.env.PORT) || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || true }));
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});
app.use('/api/auth', authRoutes);
app.use('/api/data', dataRoutes);
app.use('/api/social', socialRoutes);
app.use('/api', (_req, res) => res.status(404).json({ message: 'Not found' }));

// In production the same server also serves the built website (npm run build
// → dist/), so the whole portal is one service with one link. Any non-API path
// returns index.html so in-app links still work on refresh.
const distDir = fileURLToPath(new URL('../dist', import.meta.url));
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  // Hashed Vite bundles can be cached aggressively; HTML shell stays fresh
  app.use('/assets', express.static(path.join(distDir, 'assets'), { maxAge: '1y', immutable: true }));
  app.use(express.static(distDir, { index: false, maxAge: '1h' }));
  app.get(/^(?!\/api\/).*/, (_req, res) => {
    res.set('Cache-Control', 'no-cache');
    res.sendFile(path.join(distDir, 'index.html'));
  });
  console.log('[web] Serving the built website from dist/');
}

app.use((err, _req, res, _next) => {
  console.error('[api]', err);
  res.status(500).json({ message: 'Something went wrong on the server. Try again.' });
});

const start = async () => {
  await connectDB();
  await seedIfEmpty({ force: process.argv.some((a) => a.startsWith('--reseed')) });
  await migrateData();
  if (process.argv.includes('--seed-only') || process.argv.includes('--reseed-only')) {
    await disconnectDB();
    return;
  }
  app.listen(PORT, () => console.log(`[api] Overall360 API listening on http://localhost:${PORT}`));
};

start().catch((err) => {
  console.error('[api] Failed to start:', err.message);
  process.exit(1);
});

const shutdown = async () => { await disconnectDB(); process.exit(0); };
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
