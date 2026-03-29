const Message = require("../models/Message");
const User = require("../models/User");

// @route   POST /api/chat/send
// @access  Private
const sendMessage = async (req, res) => {
  try {
    const { receiverId, message, jobId } = req.body;

    if (!receiverId || !message) {
      return res.status(400).json({ message: "Receiver and message are required" });
    }

    // Check receiver exists
    const receiver = await User.findById(receiverId);
    if (!receiver) {
      return res.status(404).json({ message: "Receiver not found" });
    }

    const newMessage = await Message.create({
      sender: req.user._id,
      receiver: receiverId,
      message,
      jobId: jobId || null,
    });

    // Populate sender info for response
    const populated = await Message.findById(newMessage._id)
      .populate("sender", "name email role")
      .populate("receiver", "name email role");

    res.status(201).json({ success: true, message: populated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   GET /api/chat/:userId
// @access  Private — get conversation between two users
const getConversation = async (req, res) => {
  try {
    const { userId } = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
      $or: [
        { sender: myId, receiver: userId },
        { sender: userId, receiver: myId },
      ],
    })
      .populate("sender", "name role")
      .populate("receiver", "name role")
      .sort({ createdAt: 1 }); // oldest first

    // Mark messages as read
    await Message.updateMany(
      { sender: userId, receiver: myId, isRead: false },
      { isRead: true }
    );

    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   GET /api/chat/conversations
// @access  Private — get all conversations list
const getConversations = async (req, res) => {
  try {
    const myId = req.user._id;

    // Get all unique users I have chatted with
    const messages = await Message.find({
      $or: [{ sender: myId }, { receiver: myId }],
    })
      .populate("sender", "name email role company")
      .populate("receiver", "name email role company")
      .sort({ createdAt: -1 });

    // Build unique conversations list
    const conversationMap = new Map();

    messages.forEach((msg) => {
      const otherUser =
        msg.sender._id.toString() === myId.toString()
          ? msg.receiver
          : msg.sender;

      const otherId = otherUser._id.toString();

      if (!conversationMap.has(otherId)) {
        conversationMap.set(otherId, {
          user: otherUser,
          lastMessage: msg.message,
          lastTime: msg.createdAt,
          unread: msg.receiver._id.toString() === myId.toString() && !msg.isRead ? 1 : 0,
        });
      } else {
        // Count unread
        if (msg.receiver._id.toString() === myId.toString() && !msg.isRead) {
          conversationMap.get(otherId).unread += 1;
        }
      }
    });

    const conversations = Array.from(conversationMap.values());
    res.json({ success: true, conversations });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   GET /api/chat/unread
// @access  Private — get unread count
const getUnreadCount = async (req, res) => {
  try {
    const count = await Message.countDocuments({
      receiver: req.user._id,
      isRead: false,
    });
    res.json({ success: true, count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendMessage, getConversation, getConversations, getUnreadCount };