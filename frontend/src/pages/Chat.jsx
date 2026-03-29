import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";
import Loader from "../components/Loader";
import { FiSend, FiMessageCircle } from "react-icons/fi";
import toast from "react-hot-toast";

const Chat = () => {
  const { userId } = useParams();
  const { user } = useAuth();
  const { socket, onlineUsers } = useSocket();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Load conversations list
  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const { data } = await API.get("/chat/conversations");
        setConversations(data.conversations);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchConversations();
  }, []);

  // Load conversation when userId param changes
  useEffect(() => {
    if (userId) {
      fetchMessages(userId);
    }
  }, [userId]);

  // Listen for incoming messages
  useEffect(() => {
    if (socket) {
      socket.on("receiveMessage", (data) => {
        if (data.sender._id === userId || data.sender === userId) {
          setMessages((prev) => [...prev, data]);
          scrollToBottom();
        } else {
          toast(`New message from ${data.sender.name || "someone"}`, {
            icon: "💬",
          });
        }
      });

      return () => socket.off("receiveMessage");
    }
  }, [socket, userId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchMessages = async (uid) => {
    try {
      const { data } = await API.get(`/chat/${uid}`);
      setMessages(data.messages);
      // Find selected user from conversations
      const conv = conversations.find(
        (c) => c.user._id === uid
      );
      if (conv) setSelectedUser(conv.user);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSend = async () => {
    if (!newMessage.trim() || !userId) return;
    setSending(true);
    try {
      const { data } = await API.post("/chat/send", {
        receiverId: userId,
        message: newMessage,
      });

      setMessages((prev) => [...prev, data.message]);
      setNewMessage("");

      // Emit via socket for real-time
      if (socket) {
        socket.emit("sendMessage", {
          receiverId: userId,
          message: newMessage,
          sender: { _id: user._id, name: user.name },
        });
      }

      scrollToBottom();
    } catch (err) {
      toast.error("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isOnline = (uid) => onlineUsers.includes(uid);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <FiMessageCircle /> Messages
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">

        {/* Conversations List */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          <div className="p-4 border-b bg-indigo-50">
            <h2 className="font-semibold text-indigo-700">Conversations</h2>
          </div>

          {loading ? <Loader size="sm" /> : conversations.length === 0 ? (
            <div className="p-6 text-center text-gray-400">
              <FiMessageCircle size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No conversations yet</p>
            </div>
          ) : (
            <div className="overflow-y-auto h-full">
              {conversations.map((conv) => (
                <div
                  key={conv.user._id}
                  onClick={() => navigate(`/chat/${conv.user._id}`)}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                    userId === conv.user._id ? "bg-indigo-50 border-l-4 border-l-indigo-500" : ""
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      {/* Avatar */}
                      <div className="relative">
                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                          {conv.user.name?.charAt(0).toUpperCase()}
                        </div>
                        {isOnline(conv.user._id) && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 text-sm">{conv.user.name}</p>
                        <p className="text-xs text-gray-400 capitalize">{conv.user.role}</p>
                      </div>
                    </div>
                    {conv.unread > 0 && (
                      <span className="bg-indigo-600 text-white text-xs rounded-full px-2 py-0.5">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-1 truncate pl-12">
                    {conv.lastMessage}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Chat Window */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-md flex flex-col border border-gray-100">
          {!userId ? (
            <div className="flex-1 flex items-center justify-center text-gray-400 flex-col gap-3">
              <FiMessageCircle size={48} className="opacity-20" />
              <p>Select a conversation to start chatting</p>
            </div>
          ) : (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b bg-indigo-50 flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-indigo-200 rounded-full flex items-center justify-center text-indigo-700 font-bold">
                    {selectedUser?.name?.charAt(0).toUpperCase() || "?"}
                  </div>
                  {isOnline(userId) && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{selectedUser?.name || "..."}</p>
                  <p className="text-xs text-gray-500">
                    {isOnline(userId) ? (
                      <span className="text-green-500">● Online</span>
                    ) : (
                      <span className="text-gray-400">● Offline</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.length === 0 ? (
                  <div className="text-center text-gray-400 py-10">
                    <p>No messages yet. Say hello! 👋</p>
                  </div>
                ) : (
                  messages.map((msg, i) => {
                    const isMe = msg.sender._id === user._id ||
                      msg.sender === user._id;
                    return (
                      <div key={i} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl text-sm ${
                          isMe
                            ? "bg-indigo-600 text-white rounded-br-none"
                            : "bg-gray-100 text-gray-800 rounded-bl-none"
                        }`}>
                          <p>{msg.message}</p>
                          <p className={`text-xs mt-1 ${isMe ? "text-indigo-200" : "text-gray-400"}`}>
                            {new Date(msg.createdAt).toLocaleTimeString([], {
                              hour: "2-digit", minute: "2-digit"
                            })}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message... (Enter to send)"
                    className="input-field flex-1"
                  />
                  <button
                    onClick={handleSend}
                    disabled={sending || !newMessage.trim()}
                    className="btn-primary flex items-center gap-2 px-4"
                  >
                    <FiSend size={16} />
                    {sending ? "..." : "Send"}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;