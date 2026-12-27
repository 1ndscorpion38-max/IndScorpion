import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getHttpsRedirectUrl,
  isBlockedSensitivePath,
  isPathInsideBase,
} from './src/utils/security.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

interface RateEntry {
  count: number;
  resetAt: number;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = isProduction ? 180 : 1200;
const rateBuckets = new Map<string, RateEntry>();

function applySecurityHeaders(_req: Request, res: Response, next: NextFunction): void {
  res.removeHeader('X-Powered-By');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');

  if (isProduction) {
    res.setHeader(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains'
    );
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: blob:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join('; ')
    );
  }
  next();
}

function redirectToHttps(req: Request, res: Response, next: NextFunction): void {
  const forwardedProto = req.headers['x-forwarded-proto'];
  const redirectUrl = getHttpsRedirectUrl({
    isProduction,
    forwardedProto: Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto,
    secure: req.secure,
    hostname: req.hostname,
    originalUrl: req.originalUrl,
  });

  if (redirectUrl) {
    res.redirect(301, redirectUrl);
    return;
  }
  next();
}

function applyRateLimit(req: Request, res: Response, next: NextFunction): void {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const existing = rateBuckets.get(clientIp);

  if (!existing || now > existing.resetAt) {
    rateBuckets.set(clientIp, { count: 1, resetAt: now + RATE_WINDOW_MS });
  } else {
    existing.count += 1;
    if (existing.count > RATE_MAX_REQUESTS) {
      res.setHeader('Retry-After', String(Math.ceil((existing.resetAt - now) / 1000)));
      res.status(429).json({ error: 'Too many requests. Please slow down.' });
      return;
    }
  }

  // Keep map bounded without leaking memory
  if (rateBuckets.size > 5000) {
    for (const [key, entry] of rateBuckets) {
      if (now > entry.resetAt) {
        rateBuckets.delete(key);
      }
    }
  }
  next();
}

function blockSensitivePaths(req: Request, res: Response, next: NextFunction): void {
  if (isBlockedSensitivePath(req.path, isProduction)) {
    res.status(404).type('text/plain').send('Not Found');
    return;
  }
  next();
}

async function createServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(redirectToHttps);
  app.use(applySecurityHeaders);
  app.use(applyRateLimit);
  app.use(blockSensitivePaths);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR);
    const staticOptions = {
      dotfiles: 'ignore' as const,
      index: false,
      maxAge: '1d',
      setHeaders: (res: Response, filePath: string) => {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache');
        }
      },
    };
    app.use('/IndScorpion', express.static(distDir, staticOptions));
    app.use(express.static(distDir, staticOptions));

    app.get('*', (req: Request, res: Response) => {
      const requested = path.resolve(distDir, '.' + req.path);
      if (!isPathInsideBase(distDir, requested)) {
        res.status(404).type('text/plain').send('Not Found');
        return;
      }

      const indexPath = path.resolve(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) {
        res.status(404).type('text/plain').send('Not Found');
        return;
      }
      res.sendFile(indexPath);
    });
  }

  // Generic error handler prevents leaking stack traces or server paths
  app.use((_err: Error, _req: Request, res: Response, _next: NextFunction) => {
    res.status(500).json({ error: 'Unable to process request.' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ind Scorpion portfolio listening on port ${PORT}`);
  });
}

createServer().catch(() => {
  process.exit(1);
});
