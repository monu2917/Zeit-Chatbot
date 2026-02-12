// components/ChatArea.jsx - Main Chat Area Component
import React, { useState } from "react";
import { FiMenu, FiUser, FiMic } from "react-icons/fi";
import { sentMessageByUser } from "../../APIs/ChatBot";

const ChatArea = ({ toggleSidebar }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
const handleKeyPress = (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();

    if (message.trim()) {
      sendMessage();
    }
  }
};



  const sendMessage = async () => {
    if (!message.trim()) return;

    // 1️⃣ Add user message
    const userMsg = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMsg]);
    setMessage("");

    try {
      const resp = await sentMessageByUser(message);

      if (resp.success) {
        let aiMsg;

        // 2️⃣ Normal reply
        if (resp.reply) {
          aiMsg = {
            sender: "ai",
            text: resp.reply,
            type: "normal",
          };
        }

        // 3️⃣ Tool reply
        if (resp.type === "tool") {
          aiMsg = {
            sender: "ai",
            text: JSON.stringify(resp.data, null, 2),
            type: "tool",
          };
        }

        setMessages((prev) => [...prev, aiMsg]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <header className="h-14 border-b border-gray-700 flex items-center justify-between px-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
        >
          <FiMenu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mx-auto lg:mx-0">
          <span className="text-sm font-semibold">Zeit ChatBot</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors">
            <FiUser className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          // Empty State - Welcome Screen
          <div className="flex flex-col items-center justify-center h-full px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
              How can I help, monu?
            </h1>

            {/* Quick Action Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl w-full">
              <QuickActionCard
                title="Create a React component"
                description="For a task management app"
              />
              <QuickActionCard
                title="Explain SQL joins"
                description="With real-world examples"
              />
              <QuickActionCard
                title="Debug my Node.js code"
                description="Help fix authentication issues"
              />
              <QuickActionCard
                title="Design a database schema"
                description="For an e-commerce platform"
              />
            </div>
          </div>
        ) : (
          // Messages Display
          <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
            {messages.map((msg, index) => (
              <MessageBubble key={index} message={msg} />
            ))}
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-700 p-4">
        <div className="max-w-3xl mx-auto">
          <div className="relative flex items-end gap-2 bg-[#2a2a2a] rounded-2xl p-2">
            <button className="p-2 hover:bg-[#3a3a3a] rounded-lg transition-colors">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </button>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask anything"
              className="flex-1 bg-transparent resize-none outline-none text-sm py-2 px-2 max-h-32"
              rows="1"
            />

            <button className="p-2 hover:bg-[#3a3a3a] rounded-lg transition-colors">
              <FiMic className="w-5 h-5" />
            </button>

            <button
              onClick={sendMessage}
              className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>

          <p className="text-xs text-gray-400 text-center mt-2">
            ChatGPT can make mistakes. Check important info.
          </p>
        </div>
      </div>
    </div>
  );
};

// Quick Action Card Component
const QuickActionCard = ({ title, description }) => {
  return (
    <button className="text-left p-4 bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-xl transition-colors border border-gray-700">
      <h3 className="font-medium text-sm mb-1">{title}</h3>
      <p className="text-xs text-gray-400">{description}</p>
    </button>
  );
};

// Message Bubble Component
const MessageBubble = ({ message }) => {
  return (
    <div
      className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
    >
      {message.sender === "ai" && (
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-xs">AI</span>
        </div>
      )}

      <div
        className={`
        max-w-[80%] px-4 py-2 rounded-2xl
        ${
          message.sender === "user"
            ? "bg-blue-600 text-white"
            : "bg-[#2a2a2a] text-gray-100"
        }
      `}
      >
        <p className="text-sm">{message.text}</p>
      </div>

      {message.sender === "user" && (
        <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-xs">MK</span>
        </div>
      )}
    </div>
  );
};

export default ChatArea;
