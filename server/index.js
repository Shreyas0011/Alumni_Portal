import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { connectDB, disconnectDB, ensureIndexes } from './db.js';
import { seedIfEmpty, migrateData } from './seed.js';
import authRoutes from './routes/auth.js';
import dataRoutes from './routes/data.js';
import socialRoutes from './routes/social.js';

dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });

const app = express();
// Behind a host's proxy (Render etc.): use the visitor's address for req.ip
app.set('trust proxy', 1);
const PORT = Number(process.env.PORT) || 5000;

const rawOrigin = process.env.CLIENT_ORIGIN || process.env.client_origin || process.env.CORS_ORIGIN || process.env.cors_origin;
const allowedOrigins = rawOrigin
  ? rawOrigin.split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean)
  : null;
const VERCEL_ORIGIN_RE = /^https:\/\/[a-z0-9-]+\.vercel\.app$/i;
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || !allowedOrigins || allowedOrigins.includes('*')) return cb(null, true);
    const clean = origin.replace(/\/+$/, '');
    if (allowedOrigins.includes(clean) || VERCEL_ORIGIN_RE.test(clean)) return cb(null, true);
    return cb(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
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
    await ensureIndexes();
    await disconnectDB();
    return;
  }
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[api] Overall360 API listening on port ${PORT}`);
    ensureIndexes().catch(() => {});
  });
};

start().catch((err) => {
  // Log to stdout + stderr and let buffers flush before exiting so Render always captures the cause
  console.log('[api] Failed to start:', err?.message || err);
  console.error('[api] Failed to start:', err?.stack || err);
  process.exitCode = 1;
  setTimeout(() => process.exit(1), 250).unref();
});

const shutdown = async () => { await disconnectDB(); process.exit(0); };
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
