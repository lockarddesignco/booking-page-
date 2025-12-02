import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { generateConsultationResponse } from '../services/geminiService';
import { Send, Bot, User, ChevronLeft, Sparkles } from 'lucide-react';

interface AiLabProps {
  onBack: () => void;
  onBook: () => void;
}

const AiLab: React.FC<AiLabProps> = ({ onBack, onBook }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Welcome to the Lockard Design AI Lab. I can help refine your project scope before you book. What are you looking to build?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await generateConsultationResponse(messages, userMsg.text);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center animate-in fade-in slide-in-from-bottom-10 duration-500">
       <div className="w-full max-w-4xl h-[80vh] flex flex-col">
          <button 
            onClick={onBack}
            className="mb-4 text-gray-500 hover:text-cyan-400 text-sm font-bold tracking-widest uppercase transition-colors flex items-center gap-2 self-start"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </button>

          <div className="flex-1 flex flex-col bg-[#050f16] border border-white/5 rounded-none shadow-2xl relative overflow-hidden">
             {/* Header */}
             <div className="p-4 border-b border-white/5 bg-[#020609] flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
                    <h2 className="font-display font-bold text-lg text-white">SYSTEM_CONSULTANT_V2</h2>
                </div>
                <button 
                    onClick={onBook}
                    className="text-xs font-bold text-cyan-400 border border-cyan-500/30 px-3 py-1 hover:bg-cyan-500/10 transition-colors"
                >
                    READY TO BOOK ->
                </button>
             </div>

             {/* Chat Area */}
             <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-grid-bg">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'model' && (
                            <div className="w-8 h-8 rounded bg-cyan-900/30 border border-cyan-500/20 flex items-center justify-center shrink-0">
                                <Sparkles className="w-4 h-4 text-cyan-400" />
                            </div>
                        )}
                        <div className={`max-w-[80%] p-4 text-sm leading-relaxed border ${
                            msg.role === 'user' 
                            ? 'bg-white/5 border-white/10 text-white rounded-tl-lg rounded-bl-lg rounded-br-lg' 
                            : 'bg-cyan-950/20 border-cyan-500/20 text-cyan-100 rounded-tr-lg rounded-bl-lg rounded-br-lg shadow-[0_0_15px_rgba(6,182,212,0.05)]'
                        }`}>
                            {msg.text}
                        </div>
                        {msg.role === 'user' && (
                             <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center shrink-0">
                                <User className="w-4 h-4 text-gray-300" />
                            </div>
                        )}
                    </div>
                ))}
                {isLoading && (
                    <div className="flex gap-4">
                         <div className="w-8 h-8 rounded bg-cyan-900/30 border border-cyan-500/20 flex items-center justify-center shrink-0">
                            <Sparkles className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div className="p-4 bg-cyan-950/20 border border-cyan-500/20 rounded-tr-lg rounded-bl-lg rounded-br-lg flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-0"></div>
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-100"></div>
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-200"></div>
                        </div>
                    </div>
                )}
             </div>

             {/* Input Area */}
             <div className="p-4 bg-[#020609] border-t border-white/5">
                <div className="flex gap-2 relative">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyPress}
                        placeholder="Describe your project..."
                        className="w-full bg-[#050f16] border border-white/10 text-white p-4 pr-12 focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-gray-600 font-mono text-sm"
                    />
                    <button 
                        onClick={handleSend}
                        disabled={isLoading || !input.trim()}
                        className="absolute right-2 top-2 bottom-2 px-4 text-cyan-400 hover:text-white disabled:text-gray-700 transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
                <div className="text-[10px] text-gray-600 mt-2 font-mono text-center">
                    AI LAB // GEMINI-2.5-FLASH // SECURE CONNECTION
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default AiLab;