import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, User } from 'lucide-react';
import { generatePersonaResponse } from '../../lib/simulationEngine';

export default function AIPersonaChat({ personas = [], scenarioTitle, onClose }) {
  const [activePersona, setActivePersona] = useState(personas[0] || null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (activePersona && messages.length === 0) {
      setMessages([{
        id: 1,
        role: 'ai',
        text: `Hey! I'm ${activePersona.name}, ${activePersona.role}. Ask me anything about this path!`,
        persona: activePersona
      }]);
    }
  }, [activePersona]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !activePersona) return;
    const userMsg = { id: Date.now(), role: 'user', text: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      const response = generatePersonaResponse(activePersona, userMsg.text);
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', text: response, persona: activePersona }]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  return (
    <div className="h-full glass-strong border-l border-white/[0.06] flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/[0.04] flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold tracking-tight">AI Persona</h3>
          <p className="text-[9px] text-text-dim">{scenarioTitle}</p>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/[0.05] cursor-pointer text-text-dim">
          <X size={14} />
        </button>
      </div>

      {/* Persona selector */}
      {personas.length > 0 && (
        <div className="px-3 py-2 border-b border-white/[0.04] flex gap-1.5 overflow-x-auto no-scrollbar">
          {personas.map((p) => (
            <button
              key={p.name}
              onClick={() => { setActivePersona(p); setMessages([]); }}
              className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all cursor-pointer ${activePersona?.name === p.name ? 'bg-white/[0.06] text-text-primary' : 'text-text-dim hover:text-text-secondary'}`}
            >
              <span className="text-sm">{p.avatar}</span>
              <span>{p.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Active persona */}
      {activePersona && (
        <div className="px-4 py-2.5 bg-white/[0.01] border-b border-white/[0.03]">
          <div className="flex items-center gap-2">
            <span className="text-lg">{activePersona.avatar}</span>
            <div>
              <p className="text-[11px] font-medium">{activePersona.name}</p>
              <p className="text-[9px] text-text-dim">{activePersona.personality}</p>
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-accent-primary/15' : 'bg-white/[0.04]'}`}>
                {msg.role === 'user' ? <User size={11} className="text-accent-primary/70" /> : <span className="text-xs">{msg.persona?.avatar || '🤖'}</span>}
              </div>
              <div className={`max-w-[78%] px-3 py-2 rounded-xl text-xs leading-relaxed ${msg.role === 'user' ? 'bg-accent-primary/10 text-text-secondary rounded-tr-sm' : 'bg-white/[0.03] text-text-muted rounded-tl-sm'}`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
            <div className="w-6 h-6 rounded-lg bg-white/[0.04] flex items-center justify-center">
              <span className="text-xs">{activePersona?.avatar}</span>
            </div>
            <div className="px-3 py-2.5 rounded-xl rounded-tl-sm bg-white/[0.03]">
              <div className="flex gap-1">
                {[0, 0.1, 0.2].map((d, i) => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-text-dim animate-bounce" style={{ animationDelay: `${d}s` }} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-white/[0.04]">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder={activePersona ? `Ask ${activePersona.name}...` : 'Select a persona'}
            disabled={!activePersona}
            className="flex-1 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.04] text-xs focus:outline-none focus:border-accent-primary/20 transition-colors placeholder:text-text-dim disabled:opacity-40"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || !activePersona}
            className="p-2 rounded-lg bg-accent-primary/80 hover:bg-accent-primary disabled:opacity-20 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Send size={12} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
