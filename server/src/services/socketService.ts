import { Server as SocketIOServer } from 'socket.io';

let ioInstance: SocketIOServer | null = null;

export function initializeSocket(io: SocketIOServer): void {
  ioInstance = io;

  io.on('connection', (socket) => {
    console.log(`[Socket.IO] Client connected: ${socket.id}`);

    socket.on('join_date', (date: string) => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        socket.join(`date:${date}`);
      }
    });

    socket.on('leave_date', (date: string) => {
      socket.leave(`date:${date}`);
    });

    socket.on('disconnect', () => {
      // Clean up silently
    });
  });
}

export function broadcastSlotBooked(date: string, slotId: number, appointmentTime: string): void {
  if (!ioInstance) return;

  // Broadcast to room viewing this specific date
  ioInstance.to(`date:${date}`).emit('slot_status_changed', {
    date,
    slotId,
    appointmentTime,
    status: 'BOOKED',
    timestamp: new Date().toISOString(),
  });

  // Also broadcast globally so other date selectors or counters update
  ioInstance.emit('global_slot_booked', {
    date,
    slotId,
  });
}

export function broadcastSlotReleased(date: string, slotId: number): void {
  if (!ioInstance) return;

  ioInstance.to(`date:${date}`).emit('slot_status_changed', {
    date,
    slotId,
    status: 'AVAILABLE',
    timestamp: new Date().toISOString(),
  });
}
