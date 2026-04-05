const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const config = require('../../config');

let io;

const initSocket = (server) => {
    io = new Server(server, { cors: { origin: '*' } });
    
    io.use((socket, next) => {
        const token = socket.handshake.auth.token;
        if (token) {
            try { socket.user = jwt.verify(token, config.jwt.secret); } catch {}
        }
        next();
    });

    io.on('connection', (socket) => {
        console.log('Client connected:', socket.id);
        
        socket.on('join_room', (room) => socket.join(room));
        socket.on('leave_room', (room) => socket.leave(room));
        socket.on('send_message', (data) => io.to(data.room).emit('receive_message', { ...data, user: socket.user }));
    });

    return io;
};

const emit = (room, event, data) => io?.to(room).emit(event, data);

module.exports = { initSocket, emit };