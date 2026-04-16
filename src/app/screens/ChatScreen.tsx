import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Send, Paperclip, MoreVertical, CheckCheck } from "lucide-react";

const mockMessages = [
  {
    id: 1,
    sender: "helper",
    text: "Hi! I saw your request for calculus help. I'd be happy to assist!",
    time: "10:23 AM",
    read: true,
  },
  {
    id: 2,
    sender: "user",
    text: "Great! I'm struggling with integration problems.",
    time: "10:25 AM",
    read: true,
  },
  {
    id: 3,
    sender: "helper",
    text: "No problem! Can you share which specific problems you're working on?",
    time: "10:26 AM",
    read: true,
  },
  {
    id: 4,
    sender: "user",
    text: "Sure, give me a moment to take a photo of my homework.",
    time: "10:28 AM",
    read: true,
  },
  {
    id: 5,
    sender: "helper",
    text: "Sounds good! Take your time.",
    time: "10:28 AM",
    read: false,
  },
];

export default function ChatScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(mockMessages);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      sender: "user",
      text: message,
      time: new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
      read: false,
    };

    setMessages([...messages, newMessage]);
    setMessage("");
  };

  return (
    <div className="h-screen bg-neutral-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b-2 border-neutral-900 p-4 flex-shrink-0">
        <div className="max-w-sm mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate("/home")}
            className="w-10 h-10 border-2 border-neutral-900 bg-white flex items-center justify-center hover:bg-neutral-100"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm">Sarah Johnson</div>
            <div className="text-xs text-neutral-600">Online</div>
          </div>
          <button className="w-10 h-10 border-2 border-neutral-900 bg-white flex items-center justify-center hover:bg-neutral-100">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-sm mx-auto p-4 space-y-4">
          {/* Date Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-neutral-300" />
            <span className="text-xs text-neutral-600">Today</span>
            <div className="flex-1 h-px bg-neutral-300" />
          </div>

          {/* Messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] ${
                  msg.sender === "user"
                    ? "bg-neutral-900 text-white"
                    : "bg-white border-2 border-neutral-900"
                } p-3`}
              >
                <p className="text-sm mb-1">{msg.text}</p>
                <div className="flex items-center gap-1 justify-end">
                  <span className={`text-xs ${msg.sender === "user" ? "text-neutral-400" : "text-neutral-600"}`}>
                    {msg.time}
                  </span>
                  {msg.sender === "user" && (
                    <CheckCheck className={`w-3 h-3 ${msg.read ? "text-neutral-400" : "text-neutral-600"}`} />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white border-t-2 border-neutral-900 p-4 flex-shrink-0">
        <div className="max-w-sm mx-auto">
          {/* Quick Actions */}
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => navigate(`/feedback/${id}`)}
              className="flex-1 py-2 text-xs border-2 border-neutral-900 bg-white hover:bg-neutral-100 font-medium"
            >
              END & RATE
            </button>
            <button className="flex-1 py-2 text-xs border-2 border-neutral-900 bg-white hover:bg-neutral-100 font-medium">
              SEND PAYMENT
            </button>
          </div>

          {/* Message Input */}
          <form onSubmit={handleSend} className="flex gap-2">
            <button
              type="button"
              className="w-10 h-10 border-2 border-neutral-900 bg-white flex items-center justify-center hover:bg-neutral-100 flex-shrink-0"
            >
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 px-4 py-2 border-2 border-neutral-900 bg-white text-sm"
            />
            <button
              type="submit"
              className="w-10 h-10 border-2 border-neutral-900 bg-neutral-900 text-white flex items-center justify-center hover:bg-neutral-800 flex-shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
