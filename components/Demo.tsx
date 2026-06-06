'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

export default function Demo() {
  const [messages, setMessages] = useState([
    { type: 'agent', content: "Hello! I'm Aether, your autonomous AI agent. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { type: 'user', content: input }]);
    const userMessage = input;
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const responses = [
        "I've analyzed your request. Let me handle this for you...",
        "Task understood. Executing now with web access enabled.",
        "Done! I've completed the task and saved the results in your workspace.",
        "Would you like me to create a detailed report or take the next step?"
      ];
      
      setMessages(prev => [...prev, {
        type: 'agent',
        content: responses[Math.floor(Math.random() * responses.length)]
      }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <section id="demo" className="py-24 bg-zinc-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 border border-zinc-700 mb-4">
            <Bot className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">LIVE DEMO</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">
            See Aether in Action
          </h2>
          <p className="mt-4 text-xl text-zinc-400 max-w-2xl mx-auto">
            Type anything. Watch how our AI agent thinks and acts autonomously.
          </p>
        </div>

        {/* Demo Chat Window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* Chat Header */}
          <div className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-2xl bg-linear-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-semibold">Aether Agent</div>
              <div className="text-xs text-emerald-400 flex items-center gap-1">
                ● Online • Thinking enabled
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="h-130 p-6 overflow-y-auto space-y-6 bg-[radial-gradient(#27272a_0.8px,transparent_1px)] bg-size-[20px_20px]">
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: msg.type === 'user' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] px-5 py-4 rounded-2xl ${
                  msg.type === 'user' 
                    ? 'bg-white text-black' 
                    : 'bg-zinc-800 text-zinc-100'
                }`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-3 text-zinc-500">
                <Bot className="w-5 h-5" />
                <div className="flex gap-1">
                  <span className="animate-bounce">.</span>
                  <span className="animate-bounce delay-150">.</span>
                  <span className="animate-bounce delay-300">.</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-5 border-t border-zinc-800 bg-zinc-900">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Aether to do something..."
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-violet-500 text-white placeholder:text-zinc-500"
              />
              <button
                onClick={handleSend}
                className="bg-violet-600 hover:bg-violet-500 w-14 h-14 rounded-2xl flex items-center justify-center transition"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
            <p className="text-center text-xs text-zinc-500 mt-3">
              Try: "Book a flight to Dubai", "Analyze latest AI news", "Create a marketing plan"
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}