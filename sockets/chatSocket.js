const Chat = require('../models/Chat');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('joinChat', ({ user1Uid, user2Uid }) => {
      const roomId = [user1Uid, user2Uid].sort().join('_');
      socket.join(roomId);
      console.log(`User joined room: ${roomId}`);
    });

    socket.on('sendMessage', async ({ senderUid, recipientUid, text, fileUrl, fileName }) => {
      const roomId = [senderUid, recipientUid].sort().join('_');

      try {
        let chat = await Chat.findOne({ participants: { $all: [senderUid, recipientUid] } });
        if (!chat) {
          chat = new Chat({ participants: [senderUid, recipientUid], messages: [] });
        }

        const newMessage = {
          senderUid,
          text,
          fileUrl,
          fileName,
          timestamp: new Date(),
        };

        chat.messages.push(newMessage);
        await chat.save();

        io.to(roomId).emit('newMessage', newMessage);
      } catch (err) {
        console.error('Error saving message:', err);
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};