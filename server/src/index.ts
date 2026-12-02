import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import { ENV } from './config/env.js';
import { connectDatabase } from './config/database.js';
import { initializeSocket } from './services/socketService.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = new SocketIOServer(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

initializeSocket(io);

// Security & Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'LOCUS OF DETAILING Booking Platform API',
    timestamp: new Date().toISOString(),
    timezone: ENV.BUSINESS_TIMEZONE,
  });
});

// Main API Routes
app.use('/api', appointmentRoutes);

// Global Error Handler
app.use(errorHandler);

// Start server after database connection
async function startServer() {
  try {
    await connectDatabase();

    server.listen(ENV.PORT, () => {
      console.log('==================================================');
      console.log(`[SERVER] LOCUS OF DETAILING Booking Platform`);
      console.log(`[SERVER] Running on http://localhost:${ENV.PORT}`);
      console.log(`[SERVER] Business Timezone: ${ENV.BUSINESS_TIMEZONE}`);
      console.log(`[SERVER] Notification Channel: ${ENV.NOTIFICATION_CHANNEL}`);
      console.log('==================================================');
    });
  } catch (err: any) {
    console.error('[SERVER] Fatal error during startup:', err.message);
    process.exit(1);
  }
}

startServer();
