const initSockets = (io) => {
  io.on('connection', (socket) => {
    socket.on('join', (userId) => {
      if (userId) {
        socket.join(userId);
      }
    });

    socket.on('disconnect', () => {
      // Connection closed
    });
  });
};

module.exports = initSockets;
