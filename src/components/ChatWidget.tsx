"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, User, Bot, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  time?: string;
}

const quickReplies = [
  "Browse Properties",
  "Get Pricing Info",
  "Talk to an Agent",
  "Schedule a Viewing",
];

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "\ud83d\udc4b Hi! I'm your DASH AI Assistant. I can help you find properties, compare prices, and answer questions. What are you looking for?",
      time: getTime(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);
  const [unread, setUnread] = useState(1);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) setUnread(0);
  }, [isOpen]);

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setNameSubmitted(true);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Nice to meet you, ${name}! \ud83c\udfe0 How can I help you today? You can tap one of the quick options below or type your question.`,
          time: getTime(),
        },
      ]);
    }
  };

  const sendMessage = async (text?: string) => {
    const userMessage = (text || input).trim();
    if (!userMessage || isTyping) return;
    setInput("");
    setShowQuickReplies(false);

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: userMessage, time: getTime() },
    ];
    setMessages(newMessages);
    setIsTyping(true);

    // Save lead on first message
    if (!leadSaved) {
      setLeadSaved(true);
      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, firstMessage: userMessage }),
      }).catch(() => {});
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          name,
          history: newMessages.slice(-10),
        }),
      });

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response, time: getTime() },
      ]);
      if (!isOpen) setUnread((u) => u + 1);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I apologize, I'm having trouble connecting right now. Please try again in a moment.",
          time: getTime(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Demo Hint - shows when chat is closed */}
      {!isOpen && (
        <div className="mb-3 bg-[#1a2535] border border-[#3b82f6]/30 rounded-xl px-4 py-3 shadow-xl shadow-black/30 animate-bounce-slow max-w-[280px]">
          <p className="text-white text-xs font-semibold mb-1">Try the AI Chatbot</p>
          <p className="text-[#94a3b8] text-[11px] leading-relaxed">Click here to chat with the AI assistant. Your conversation will automatically create a lead in the Dashboard (Tab 2) in real-time.</p>
          <div className="w-3 h-3 bg-[#1a2535] border-r border-b border-[#3b82f6]/30 rotate-45 absolute -bottom-1.5 right-10" />
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="mb-4 rounded-2xl overflow-hidden shadow-2xl shadow-black/40 animate-slide-up"
          style={{
            width: "370px",
            height: "500px",
            backgroundColor: "#1a2535",
            border: "1px solid #2a3a4a",
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#3b82f6] to-[#2563eb]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">DASH AI Assistant</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-[#10b981] rounded-full" />
                  <p className="text-white/70 text-xs">Online — Replies instantly</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white hover:bg-white/10 rounded-lg p-1.5 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Demo Context inside Chat */}
          <div className="bg-[#10b981]/10 border-b border-[#10b981]/20 px-4 py-2">
            <p className="text-[#10b981] text-[10px] font-medium">DEMO: This is a real AI chatbot powered by Claude. Chat naturally — your name and first message are saved as a lead in the CRM dashboard.</p>
          </div>

          {!nameSubmitted ? (
            /* Name Collection */
            <div className="flex flex-col items-center justify-center h-[calc(100%-56px)] px-6">
              <div className="w-16 h-16 bg-[#3b82f6]/20 rounded-full flex items-center justify-center mb-4 relative">
                <User className="w-8 h-8 text-[#3b82f6]" />
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#10b981] rounded-full flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">Welcome!</h3>
              <p className="text-[#94a3b8] text-sm text-center mb-6">
                What&apos;s your name? I&apos;d love to help you find the perfect property in Dubai.
              </p>
              <form onSubmit={handleNameSubmit} className="w-full flex gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name..."
                  className="flex-1 bg-[#0f1923] border border-[#2a3a4a] rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#94a3b8]/50 focus:outline-none focus:border-[#3b82f6] transition-colors"
                  autoFocus
                />
                <button
                  type="submit"
                  className="bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-xl px-4 py-3 transition-colors hover:scale-105"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          ) : (
            /* Chat Interface */
            <div className="flex flex-col h-[calc(100%-56px)]">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex gap-2 ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    } animate-fade-in`}
                  >
                    {msg.role === "assistant" && (
                      <div className="w-7 h-7 bg-[#3b82f6]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Bot className="w-4 h-4 text-[#3b82f6]" />
                      </div>
                    )}
                    <div>
                      <div
                        className={`max-w-[240px] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-[#3b82f6] text-white rounded-br-md"
                            : "bg-[#0f1923] text-[#e2e8f0] border border-[#2a3a4a] rounded-bl-md"
                        }`}
                      >
                        {msg.content}
                      </div>
                      {msg.time && (
                        <p className={`text-[10px] text-[#94a3b8]/50 mt-1 ${msg.role === "user" ? "text-right" : "text-left ml-1"}`}>
                          {msg.time}
                        </p>
                      )}
                    </div>
                    {msg.role === "user" && (
                      <div className="w-7 h-7 bg-[#10b981]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <User className="w-4 h-4 text-[#10b981]" />
                      </div>
                    )}
                  </div>
                ))}

                {/* Quick Replies */}
                {showQuickReplies && nameSubmitted && !isTyping && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {quickReplies.map((qr, i) => (
                      <button
                        key={i}
                        onClick={() => sendMessage(qr)}
                        className="bg-[#3b82f6]/10 border border-[#3b82f6]/30 text-[#3b82f6] text-xs font-medium rounded-full px-3 py-1.5 hover:bg-[#3b82f6]/20 transition-all hover:scale-105"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}

                {isTyping && (
                  <div className="flex gap-2">
                    <div className="w-7 h-7 bg-[#3b82f6]/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-[#3b82f6]" />
                    </div>
                    <div className="bg-[#0f1923] border border-[#2a3a4a] rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5">
                      <span className="w-2 h-2 bg-[#94a3b8] rounded-full typing-dot"></span>
                      <span className="w-2 h-2 bg-[#94a3b8] rounded-full typing-dot"></span>
                      <span className="w-2 h-2 bg-[#94a3b8] rounded-full typing-dot"></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="p-3 border-t border-[#2a3a4a] flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-[#0f1923] border border-[#2a3a4a] rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-[#94a3b8]/50 focus:outline-none focus:border-[#3b82f6] transition-colors"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={isTyping || !input.trim()}
                  className="bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-50 disabled:hover:bg-[#3b82f6] text-white rounded-xl px-3.5 py-2.5 transition-all hover:scale-105"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative flex items-center gap-2.5 rounded-full shadow-lg shadow-black/30 transition-all duration-300 hover:scale-105 ${
          isOpen
            ? "bg-[#1a2535] border border-[#2a3a4a] px-4 py-3"
            : "bg-gradient-to-r from-[#3b82f6] to-[#2563eb] hover:from-[#2563eb] hover:to-[#1d4ed8] px-5 py-3.5"
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-[#94a3b8]" />
        ) : (
          <>
            <MessageCircle className="w-5 h-5 text-white" />
            <span className="text-white font-semibold text-sm">DASH AI</span>
          </>
        )}
        {!isOpen && unread > 0 && (
          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">
            {unread}
          </span>
        )}
      </button>
    </div>
  );
}
