'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/ui/Navbar';
import { Send, User, Bot, Sparkles } from 'lucide-react';

export default function PersonaPage() {
  const [persona, setPersona] = useState('Future Tech CEO');
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState<{ role: string; content: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newHistory = [...history, { role: 'user', content: message }];
    setHistory(newHistory);
    setMessage('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/persona', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ persona, message, history: newHistory })
      });
      const data = await res.json();
      
      if (data.response) {
        setHistory([...newHistory, { role: 'model', content: data.response }]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-hidden relative">
      <Navbar />
      <div className="bg-mesh" />

      <div className="max-w-4xl mx-auto pt-36 px-6 relative z-10 pb-20">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-black bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4 tracking-tighter">
            Persona Sync
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Interact with your digital twin or a simulated persona.
          </p>
        </div>

        <div className="glass-panel p-6 flex flex-col h-[600px]">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
            <div className="p-3 bg-accent-primary/20 rounded-xl">
              <Sparkles className="w-6 h-6 text-accent-primary" />
            </div>
            <input 
              type="text" 
              value={persona}
              onChange={(e) => setPersona(e.target.value)}
              className="bg-transparent border-none text-xl font-bold text-white focus:outline-none focus:ring-0 w-full"
              placeholder="Enter Persona (e.g. Future Tech CEO)"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2">
            {history.length === 0 && (
              <div className="text-center text-gray-500 mt-20 italic">
                Start a conversation with {persona}...
              </div>
            )}
            {history.map((msg, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`p-2 rounded-full h-10 w-10 flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-blue-500/20 text-blue-400' : 'bg-accent-primary/20 text-accent-primary'}`}>
                  {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                <div className={`px-4 py-3 rounded-2xl max-w-[80%] ${msg.role === 'user' ? 'bg-blue-500/10 text-blue-50 border border-blue-500/20 rounded-tr-sm' : 'bg-white/5 text-gray-200 border border-white/10 rounded-tl-sm'}`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
            {loading && (
              <div className="flex gap-4">
                <div className="p-2 rounded-full h-10 w-10 flex items-center justify-center shrink-0 bg-accent-primary/20 text-accent-primary">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/5 text-gray-200 border border-white/10 rounded-tl-sm flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent-primary animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-accent-primary animate-bounce delay-100" />
                  <div className="w-2 h-2 rounded-full bg-accent-primary animate-bounce delay-200" />
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <input 
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type your message..."
              className="w-full bg-black/50 border border-white/10 rounded-xl pl-4 pr-12 py-4 text-white focus:outline-none focus:border-accent-primary transition-colors"
            />
            <button 
              onClick={sendMessage}
              disabled={loading || !message.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-accent-primary text-black disabled:opacity-50 transition-opacity"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
