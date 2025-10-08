import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

const LiveChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() === '') return;

    // n8n Webhook Integration:
    // This is where you would send the message to an n8n webhook.
    // fetch('YOUR_N8N_WEBHOOK_URL', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ message: message, user: 'WebsiteVisitor' })
    // });
    alert(`Message sent to support (dev placeholder): "${message}"`);
    setMessage('');
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-brand-primary text-brand-white rounded-full shadow-lg flex items-center justify-center z-50 transform hover:scale-110 transition-transform"
        aria-label="Open Live Chat"
      >
        <MessageSquare size={32} />
      </button>

      {isOpen && (
        <div id="chat-widget" className="fixed bottom-24 right-6 w-[calc(100%-3rem)] sm:w-80 bg-brand-white dark:bg-brand-dark-card rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden animate-fade-in-up">
          <header className="bg-brand-primary text-brand-white p-4 flex justify-between items-center">
            <h3 className="font-heading font-bold">Live Chat</h3>
            <button onClick={() => setIsOpen(false)} aria-label="Close chat">
              <X size={20} />
            </button>
          </header>

          <div className="p-4 flex-1">
            <p className="text-sm text-center text-brand-text-light/80 dark:text-brand-text-dark/80">
              Have a question? Send me a message, and I'll get back to you as soon as possible!
            </p>
          </div>

          <form onSubmit={handleSend} className="p-4 border-t dark:border-brand-primary/20">
            <div className="flex items-center bg-brand-background dark:bg-brand-dark-bg rounded-full">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-transparent px-4 py-2 focus:outline-none"
              />
              <button type="submit" className="p-3 text-brand-primary hover:text-brand-secondary" aria-label="Send message">
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default LiveChatWidget;