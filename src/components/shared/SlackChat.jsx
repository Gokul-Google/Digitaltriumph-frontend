import { useState, useEffect, useRef } from "react";
import axios from "axios";
import {v4 as uuidv4} from 'uuid';
import { X, Send } from "lucide-react";

const IDLE_TIME = 10 * 60 * 1000 //10 min

export default function SlackChat({ onClose }) {
    const [sessionId, setSessionId] = useState(()=>uuidv4());
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const lastActivityRef = useRef(Date.now());
    const timerRef = useRef(null);
 
    // Reset chat
    const resetChat = () => {
    setSessionId(uuidv4());
    setMessages([]);
    lastActivityRef.current = Date.now();
  };
  
  // Track activity
   const markActivity = () => {
    lastActivityRef.current = Date.now();
  };

  // Send Message
    const sendMessage = async () => {
        if (!input.trim()) return;

        markActivity();
        const res =  await axios.post(`${import.meta.env.VITE_BASE_URL}/api/chat/send`, { message: input, sessionId });

        setMessages(prev => [...prev, { text: input, from: "user", ts: res.data.ts }]);
        setInput("");
    };

    //Fetch Message
    useEffect(() => {
        const fetchMessages = async () => {
            try{
            const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/chat/messages?sessionId=${sessionId}`);
           setMessages(prev => {
  const map = new Map();

  // keep existing messages
  prev.forEach(m => map.set(m.ts, m));

  // merge Slack messages
  res.data.forEach(m => map.set(m.ts, m));

  return Array.from(map.values()).sort(
    (a, b) => parseFloat(a.ts) - parseFloat(b.ts)
  );
});
            }catch (err)
            {
                console.error(err);
            }
        };

        fetchMessages();
        const interval = setInterval(fetchMessages, 3000);
        return () => clearInterval(interval);
    }, [sessionId]);

    //Idel Timer
    useEffect(() => {
    timerRef.current = setInterval(() => {
      const now = Date.now();
      if (now - lastActivityRef.current > IDLE_TIME) {
        resetChat();
      }
    }, 60 * 1000); // check every minute

    return () => clearInterval(timerRef.current);
  }, []);

//close chat
const handleClose = () => {
    resetChat();
    onClose();
  };

    return (
        <div className="fixed bottom-24 right-6 w-80 h-[420px] bg-white shadow-2xl rounded-xl flex flex-col z-50">

            {/* Header */}
            <div className="flex items-center justify-between bg-black text-white px-4 py-3 rounded-t-xl">
                <span className="font-semibold">Digital Triumph 👋</span>
                <button onClick={onClose}>
                    <X size={18} />
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-gray-200">
                {messages.map((msg) => (
                    <div
                        key={msg.ts}
                        className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`px-3 py-2 max-w-[75%] text-sm ${msg.from === "user"
                                ? "bg-blue-600 rounded-bl-full rounded-tl-full rounded-tr-full text-white"
                                : "bg-white shadow-md text-gray-900/90 rounded-br-full rounded-tl-full rounded-tr-full"
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>

            {/* Input */}
            <div className="p-2 border-t bg-black/90 flex gap-2">
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-white shadow-md text-black rounded-lg px-3 py-2 text-sm focus:outline-none"
                />
                <button
                    onClick={sendMessage}
                    className="bg-blue-600 text-white px-3 rounded-lg"
                >
                    <Send size={16} />
                </button>
            </div>
        </div>
    );
}
