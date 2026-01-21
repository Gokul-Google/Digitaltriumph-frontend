import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { socket } from './socket';

const ChatWindow = () => {
  const { projectId, channelId } = useParams(); // ✅ FIX
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!projectId || !channelId) return;
    setLoading(true);
    axios
      .get(
        `${import.meta.env.VITE_BASE_URL}/api/contact-messages/${email}`
      )
      .then((res) => {
        setMessages(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => setMessages([]))
      .finally(() => setLoading(false));
  }, [email]);

  //  --------Socket Logic-----------
  useEffect(() => {
    socket.on("agent-reply", (msg) => {
      setMessages((prev) => [...prev, { senderId: { name: "Agent" }, text: msg }]);
    });

    return () => {
      socket.off("agent-reply");
    };
  }, []);

  /* ---------- Auto scroll ---------- */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  /* ---------- Send Message ---------- */
  const sendMessage = async () => {
    if (!text.trim()) return;

    const messageData = {
      text,
      projectId,
      channelId,
      senderId: "CURRENT_USER_ID", // replace later
    };

    // save to DB
    await axios.post(
      `${import.meta.env.VITE_BASE_URL}/api/contact-messages`,
      messageData
    );
    // emit socket
    socket.emit("send-message", messageData);

    setText("");
  };

  if (!projectId || !channelId) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400">
        Select a channel to start chatting
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b p-3 font-semibold bg-gray-50">
        #{channelId}
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {loading && <p className="text-gray-400">Loading messages…</p>}

        {!loading && messages.length === 0 && (
          <p className="text-gray-400">No messages yet</p>
        )}
        {messages.map((msg, i) => (
          <div key={i}>
            <strong>{msg.senderId?.name || "User"}</strong>: {msg.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t p-3 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          onClick={sendMessage}
          className="px-4 bg-indigo-600 text-white rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
