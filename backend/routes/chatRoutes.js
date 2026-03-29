const express = require("express");
const router = express.Router();
const {
  sendMessage,
  getConversation,
  getConversations,
  getUnreadCount,
} = require("../controllers/chatController");
const { protect } = require("../middleware/authMiddleware");

router.post("/send", protect, sendMessage);
router.get("/conversations", protect, getConversations);
router.get("/unread", protect, getUnreadCount);
router.get("/:userId", protect, getConversation);

module.exports = router;