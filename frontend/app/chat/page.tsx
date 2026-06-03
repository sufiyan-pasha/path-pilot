'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Bot, 
  User, 
  Compass, 
  MessageSquare, 
  HelpCircle, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

const suggestionChips = [
  "Recommend a full stack React/Node project idea",
  "How should I describe bullet points in my resume?",
  "Review common React Hooks interview questions",
  "Create a 1-month study plan for MySQL databases"
];

export default function ChatPage() {
  const { chatMessages, fetchChatHistory, sendChatMessage, isLoadingChat } = useAppStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchChatHistory();
  }, [fetchChatHistory]);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isLoadingChat]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

const handleSend = async (textToSend: string) => {
  console.log('[CHAT PAGE] handleSend called with:', textToSend);
  
  if (!textToSend.trim()) {
    console.log('[CHAT PAGE] Empty message, ignoring');
    return;
  }
  
  // Clear input immediately
  setInput('');
  
  try {
    console.log('[CHAT PAGE] Calling sendChatMessage...');
    await sendChatMessage(textToSend);
    console.log('[CHAT PAGE] sendChatMessage completed');
  } catch (err) {
    console.error('[CHAT PAGE] Error:', err);
  }
};

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col justify-between glass-panel rounded-3xl overflow-hidden border border-white/5 relative">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brandSecondary/5 blur-[80px] pointer-events-none" />

      {/* Header info */}
      <div className="h-16 border-b border-white/5 bg-black/20 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brandPrimary to-brandSecondary flex items-center justify-center text-white font-bold text-xs">
            M
          </div>
          <div>
            <span className="font-bold text-sm text-white">AI Career Mentor</span>
            <p className="text-[10px] text-gray-500 font-medium">Path Pilot Advisor &bull; Active</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-bold bg-white/5 border border-white/10 px-3 py-1 rounded-full uppercase tracking-wider">
          <Sparkles size={10} className="text-brandAccent mr-1 animate-pulse" />
          Gemini Powered
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {chatMessages.length === 0 && !isLoadingChat ? (
          // Onboarding Suggestions Screen
          <div className="max-w-md mx-auto h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brandPrimary to-brandSecondary flex items-center justify-center text-white shadow-glow-primary">
              <Bot size={24} />
            </div>
            
            <div>
              <h3 className="font-bold text-white text-base mb-2">Speak with your Career Navigator</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                I can help you review resume descriptions, suggest learning resources, construct study routines, and run practice coding queries.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 w-full">
              {suggestionChips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleSend(chip)}
                  className="p-3 text-left bg-white/5 border border-white/10 hover:border-brandPrimary/35 rounded-xl text-xs text-gray-300 hover:text-white transition-all flex items-center justify-between group"
                >
                  {chip}
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-brandPrimary" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          // Message Bubble rendering
          <div className="space-y-4 max-w-4xl mx-auto">
            {chatMessages.map((msg, index) => {
              const isAi = msg.role === 'model';
              return (
                <div 
                  key={index}
                  className={`flex ${isAi ? 'justify-start' : 'justify-end'} items-start space-x-3`}
                >
                  {isAi && (
                    <div className="w-8 h-8 rounded-lg bg-brandSecondary/20 border border-brandSecondary/30 flex items-center justify-center text-brandSecondary shrink-0">
                      <Bot size={16} />
                    </div>
                  )}

                  <div className={`
                    max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed
                    ${isAi 
                      ? 'bg-white/5 border border-white/5 text-gray-200' 
                      : 'bg-brandPrimary text-white font-medium shadow-glow-primary/10'
                    }
                  `}>
                    {/* Render simple markdown lines */}
                    <div className="space-y-2 whitespace-pre-wrap">
                      {msg.content}
                    </div>
                  </div>

                  {!isAi && (
                    <div className="w-8 h-8 rounded-lg bg-brandPrimary/20 border border-brandPrimary/30 flex items-center justify-center text-brandPrimary shrink-0">
                      <User size={16} />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Loader Indicator */}
            {isLoadingChat && (
              <div className="flex justify-start items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-brandSecondary/20 border border-brandSecondary/30 flex items-center justify-center text-brandSecondary shrink-0">
                  <Bot size={16} />
                </div>
                <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex items-center space-x-1.5 w-16">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Suggestion tags bar above input (if messages exist) */}
      {chatMessages.length > 0 && (
        <div className="overflow-x-auto px-6 py-2 bg-black/10 border-t border-white/5 flex space-x-2 scrollbar-none shrink-0">
          {suggestionChips.slice(0, 3).map((chip) => (
            <button
              key={chip}
              onClick={() => handleSend(chip)}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[10px] text-gray-400 hover:text-white transition-all whitespace-nowrap shrink-0"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Chat Form Input */}
      <div className="p-4 bg-black/25 border-t border-white/5 shrink-0">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoadingChat}
            placeholder="Type your question about technical stacks, roadmap pacing, projects..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brandPrimary transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoadingChat}
            className="p-3 rounded-xl bg-gradient-to-r from-brandPrimary to-brandSecondary text-white hover:opacity-90 transition-all shadow-glow-primary disabled:opacity-50 shrink-0"
          >
            <Send size={14} />
          </button>
        </form>
      </div>
    </div>
  );
}
