"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestedQuestions = [
  "What does a lawyer actually do all day?",
  "How do I become a lawyer?",
  "What's the difference between criminal and civil law?",
  "Tell me about a famous Supreme Court case",
  "What are Miranda Rights and why do they matter?",
  "What happens during a real trial?",
  "What's the hardest part about being a lawyer?",
  "Can you explain the Constitution to me?",
  "What types of lawyers are there?",
  "How does the jury system work?",
  "What's the most important law ever passed?",
  "What skills do I need to be a great lawyer?",
];

export default function JusticeGuidePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: text.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/justice-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text.trim(),
          history: messages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response },
      ]);
    } catch {
      setError("Failed to connect to Justice Guide. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-3xl mr-2">🤖</span>
          <span className="bg-gradient-to-r from-[#4169E1] to-[#D4AF37] bg-clip-text text-transparent">
            Justice Guide
          </span>
        </h1>
        <p className="text-gray-400">Your AI law mentor — ask anything about law and justice!</p>
      </motion.div>

      {/* Chat Area */}
      <div className="glass-card flex-1 flex flex-col min-h-[500px] max-h-[600px]">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center">
              <span className="text-5xl mb-4 float inline-block">⚖️</span>
              <p className="text-gray-400 text-center mb-6">
                Hi there! I&apos;m your Justice Guide. Ask me anything about law, courts, legal careers, or famous cases!
              </p>

              {/* Suggested Questions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-xl w-full">
                {suggestedQuestions.slice(0, 6).map((q, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(q)}
                    className="text-left text-sm p-3 rounded-xl bg-[rgba(65,105,225,0.06)] border border-[rgba(65,105,225,0.12)] text-gray-300 hover:bg-[rgba(65,105,225,0.12)] hover:border-[rgba(65,105,225,0.25)] transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* More suggestions toggle */}
              <details className="mt-3 w-full max-w-xl">
                <summary className="text-xs text-gray-500 cursor-pointer text-center hover:text-gray-300">
                  More question ideas...
                </summary>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                  {suggestedQuestions.slice(6).map((q, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(q)}
                      className="text-left text-sm p-3 rounded-xl bg-[rgba(65,105,225,0.06)] border border-[rgba(65,105,225,0.12)] text-gray-300 hover:bg-[rgba(65,105,225,0.12)] hover:border-[rgba(65,105,225,0.25)] transition-all"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </details>
            </div>
          ) : (
            <>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#4169E1] text-white rounded-br-sm"
                        : "bg-[rgba(65,105,225,0.08)] border border-[rgba(65,105,225,0.15)] text-gray-200 rounded-bl-sm"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <span className="text-xs text-[#D4AF37] font-semibold block mb-1">Justice Guide</span>
                    )}
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-[rgba(65,105,225,0.08)] border border-[rgba(65,105,225,0.15)] p-3.5 rounded-2xl rounded-bl-sm">
                    <span className="text-xs text-[#D4AF37] font-semibold block mb-1">Justice Guide</span>
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-[#4169E1] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-[#4169E1] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-[#4169E1] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </motion.div>
              )}

              {error && (
                <div className="text-center p-3 bg-[rgba(231,76,60,0.1)] border border-[rgba(231,76,60,0.3)] rounded-xl">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-[rgba(65,105,225,0.15)]">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
              placeholder="Ask me anything about law..."
              className="flex-1 bg-[rgba(255,255,255,0.05)] border border-[rgba(65,105,225,0.2)] rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#4169E1] transition-colors text-sm"
              disabled={isLoading}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={isLoading || !input.trim()}
              className="btn-primary px-5 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
