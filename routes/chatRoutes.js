const express = require('express');
const router = express.Router();
const {
  getChatHistory,
  getUserChats,
} = require('../controllers/chatController');

router.get('/history/:user1Uid/:user2Uid', getChatHistory);

// ✅ Dashboard chat list
router.get('/list/:userUid', getUserChats);

module.exports = router;
