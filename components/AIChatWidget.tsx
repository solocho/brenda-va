import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Loader } from 'lucide-react';
import { getAIChatResponse } from '../services/geminiService';
import type { Message } from '../types';

const AIChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: "Hi there! I'm Brenda's AI assistant. How can I help you with her services today?" },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    // The new history including the user's latest message is sent to the backend.
    const historyForAPI = [...messages, userMessage];

    try {
      const aiResponseText = await getAIChatResponse(historyForAPI);
      const aiMessage: Message = { sender: 'ai', text: aiResponseText };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = { sender: 'ai', text: "Sorry, I'm having trouble connecting. Please try again later." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-28 right-6 w-16 h-16 bg-brand-primary text-brand-white rounded-full shadow-lg flex items-center justify-center z-50 transform hover:scale-110 transition-transform"
        aria-label="Open AI Chat Assistant"
      >
        <Bot size={32} />
      </button>

      {isOpen && (
        <div id="ai-chat-widget" className="fixed bottom-6 right-6 sm:bottom-24 sm:right-6 w-[calc(100%-3rem)] sm:w-96 h-[60vh] bg-brand-white dark:bg-brand-dark-card rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden animate-fade-in-up">
          <header className="bg-brand-primary text-brand-white p-4 flex justify-between items-center">
            <h3 className="font-heading font-bold">AI Assistant</h3>
            <button onClick={() => setIsOpen(false)} aria-label="Close chat">
              <X size={20} />
            </button>
          </header>

          <div className="flex-1 p-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div key={index} className={`flex mb-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    msg.sender === 'user' ? 'bg-brand-primary text-brand-white' : 'bg-brand-background dark:bg-brand-dark-bg text-brand-text-light dark:text-brand-text-dark'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start mb-4">
                  <div className="bg-brand-background dark:bg-brand-dark-bg p-3 rounded-lg">
                      <Loader className="animate-spin" size={20} />
                  </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t dark:border-brand-primary/20">
            <div className="flex items-center bg-brand-background dark:bg-brand-dark-bg rounded-full">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about services..."
                className="flex-1 bg-transparent px-4 py-2 focus:outline-none"
                disabled={isLoading}
              />
              <button onClick={handleSend} disabled={isLoading} className="p-3 text-brand-primary hover:text-brand-secondary disabled:text-gray-400" aria-label="Send message">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatWidget;