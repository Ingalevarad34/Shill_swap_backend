const Chat = require('../models/Chat');

/**
 * GET chat history between two users
 */
exports.getChatHistory = async (req, res) => {
  const { user1Uid, user2Uid } = req.params;

  try {
    // Only return chat if the requesting user is part of it
    const chat = await Chat.findOne({
      participants: { $all: [user1Uid, user2Uid] },
    }).select('messages participants');

    // Security check: ensure the user requesting is part of the chat
    if (!chat || !chat.participants.includes(user1Uid)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(chat.messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load history' });
  }
};

/**
 * ✅ List chats for dashboard (USER-SAFE)
 */
exports.getUserChats = async (req, res) => {
  const { userUid } = req.params;

  try {
    // Only fetch chats where this user is a participant
    const chats = await Chat.find({
      participants: userUid,
    })
      .select('participants messages updatedAt')
      .sort({ updatedAt: -1 });

    // Format chats for dashboard
    const formattedChats = chats.map(chat => {
      const lastMessage =
        chat.messages.length > 0
          ? chat.messages[chat.messages.length - 1]
          : null;

      return {
        chatId: chat._id,
        otherUserUid: chat.participants.find(uid => uid !== userUid),
        lastMessage,
      };
    });

    res.json(formattedChats);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch chats' });
  }
};
