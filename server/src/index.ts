import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { getAppInfo } from '@seva/shared';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const app = express();
const port = parseInt(process.env.PORT || '3000', 10);

app.use(express.json());

// Health endpoint required for Docker and CI
app.get('/health', (_req: Request, res: Response) => {
  const info = getAppInfo();
  res.status(200).json({
    status: 'ok',
    app: info.name,
    version: info.version,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Static assets from built web frontend
const staticDir = process.env.STATIC_DIR || path.resolve(__dirname, '../../web/dist');

if (fs.existsSync(staticDir)) {
  app.use(express.static(staticDir));
  app.get('*', (req: Request, res: Response) => {
    // Avoid hijacking API routes
    if (req.path.startsWith('/api/')) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    const indexPath = path.join(staticDir, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath);
    } else {
      res.status(200).send('<h1>Seva</h1><p>Web bundle building...</p>');
    }
  });
} else {
  app.get('/', (_req: Request, res: Response) => {
    res.status(200).send('<h1>Seva</h1><p>Static bundle directory not found yet.</p>');
  });
}

// Start listening if run directly
const isMain = process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);

if (isMain) {
  app.listen(port, '0.0.0.0', () => {
    console.log(`Seva server listening on port ${port} (http://localhost:${port})`);
  });
}
