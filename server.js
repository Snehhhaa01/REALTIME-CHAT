const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const path = require('path');

// Serve static files from "public"
app.use(express.static(path.join(__dirname, 'public')));

// Socket.IO connection
io.on('connection', (socket) => {
    console.log('A user connected');

    // When receiving a chat message
    socket.on('chat message', (msg) => {
        io.emit('chat message', msg); // Broadcast to all users
    });

    // When user disconnects
    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

// Run server
http.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
