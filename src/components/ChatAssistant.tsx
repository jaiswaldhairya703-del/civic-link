/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, X, MessageSquare, Loader2 } from 'lucide-react';
import { askAssistant, ChatMessage } from '../lib/gemini';
import { LanguageCode, TranslationStrings } from '../types';

interface ChatAssistantProps {
  language: LanguageCode;
  t: TranslationStrings;
  embedded?: boolean;
  serviceContext?: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function ChatAssistant({ language, t, embedded = false, serviceContext }: ChatAssistantProps) {
  const [isOpen, setIsOpen] = useState(embedded);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: t.chatPlaceholder,
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async (overridePrompt?: string) => {
    const promptToSend = overridePrompt || input;
    if (!promptToSend.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: promptToSend,
      sender: 'user',
      timestamp: new Date()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    if (!overridePrompt) setInput('');
    setIsLoading(true);

    // Convert internal message format to Gemini ChatMessage format
    // Filter out the initial welcome message to avoid confusing the model with local translations in the history
    const history: ChatMessage[] = newMessages
      .filter(m => m.id !== 'welcome')
      .map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

    const botResponse = await askAssistant(history, language, serviceContext);
    
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: botResponse || '...',
      sender: 'bot',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  // Allow App.tsx to potentially trigger helper via custom event or just effect
  useEffect(() => {
    const handleTrigger = (e: any) => {
      if (e.detail?.prompt) {
        handleSend(e.detail.prompt);
        if (!embedded) setIsOpen(true);
      }
    };
    window.addEventListener('trigger-ai-help', handleTrigger);
    return () => window.removeEventListener('trigger-ai-help', handleTrigger);
  }, [language, serviceContext]);

  const chatContent = (
    <div className={`flex flex-col h-full overflow-hidden ${embedded ? '' : 'w-[400px] h-[600px] max-w-[calc(100vw-48px)] max-h-[calc(100vh-120px)] shadow-2xl bg-white'}`}>
      {/* Header */}
      <div className={`p-4 border-b flex items-center justify-between ${embedded ? 'bg-white' : 'bg-slate-900 text-white'}`}>
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${embedded ? 'bg-[#2563EB] text-white font-bold italic text-xs' : 'bg-white/10 text-white'}`}>
            {embedded ? 'AI' : <Bot className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight">{t.chatAssistantTitle}</h3>
            <div className="flex items-center gap-1.5 text-[10px] text-green-500 font-bold uppercase tracking-wider" aria-live="polite">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              {embedded ? 'Active' : 'Online'}
            </div>
          </div>
        </div>
        {!embedded && (
          <button 
            onClick={() => setIsOpen(false)} 
            className="hover:opacity-70 transition-opacity p-1"
            aria-label="Close Assistant"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        role="log"
        aria-label="Chat Message History"
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-white"
      >
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'} gap-3`}
          >
            <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold ${
              msg.sender === 'user' ? 'bg-slate-200 text-slate-500' : 'bg-[#2563EB] text-white italic'
            }`} aria-hidden="true">
              {msg.sender === 'user' ? 'U' : 'AI'}
            </div>
            <div 
              className={msg.sender === 'user' ? 'chat-msg-user' : 'chat-msg-bot'}
              aria-label={`${msg.sender === 'user' ? 'Your message' : 'Assistant response'}: ${msg.text}`}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-row gap-3"
            aria-busy="true"
            aria-label="Assistant is thinking"
          >
            <div className="w-6 h-6 rounded-full shrink-0 bg-[#2563EB] text-white italic flex items-center justify-center text-[10px] font-bold" aria-hidden="true">AI</div>
            <div className="chat-msg-bot">
              <Loader2 className="w-3 h-3 animate-spin opacity-50" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-white">
        <label htmlFor="chat-input" className="sr-only">{t.chatPlaceholder}</label>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 flex items-center gap-2">
          <input
            id="chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.chatPlaceholder}
            className="bg-transparent border-none text-xs flex-1 focus:ring-0 px-2 outline-none text-slate-800"
            aria-label={t.chatPlaceholder}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-[#2563EB] p-1.5 rounded-md text-white hover:bg-[#1D4ED8] disabled:opacity-50 transition-all font-bold"
            aria-label="Send message"
          >
            <Send className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full max-h-[640px] overflow-hidden">
        {chatContent}
      </div>
    );
  }

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#2563EB] text-white rounded-full shadow-xl flex items-center justify-center z-50 overflow-hidden lg:hidden"
      >
        <MessageSquare className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 shadow-2xl rounded-2xl overflow-hidden border border-slate-200 lg:hidden"
          >
            {chatContent}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
