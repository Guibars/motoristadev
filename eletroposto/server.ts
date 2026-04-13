import express from 'express';
import { createServer as createViteServer } from 'vite';
import { createServer } from 'http';
import cors from 'cors';
import path from 'path';
import apiRoutes from './src/server/api/routes.js';
import { setupOcppServer } from './src/server/ocpp/server.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API routes
  app.use('/api', apiRoutes);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = createServer(app);

  // Setup OCPP WebSocket Server
  setupOcppServer(server);

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`OCPP Server listening on ws://localhost:${PORT}/ocpp/:chargePointId`);
  });
}

startServer();
