import React, { useState, useEffect } from 'react';
import { X, Mail } from 'lucide-react';

const NewsletterPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
        // Show popup only if it hasn't been closed this session
        if (!sessionStorage.getItem('newsletterPopupClosed')) {
            setIsVisible(true);
        }
    }, 5000); // Show popup after 5 seconds

    return () => clearTimeout(timer);
  }, []);
  
  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('newsletterPopupClosed', 'true');
  }

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      const formData = new FormData(form);

      // n8n Integration Point: Newsletter Popup Subscription
      // Uncomment the code below and replace the URL with your n8n webhook.
      /*
      fetch('YOUR_N8N_NEWSLETTER_WEBHOOK_URL', {
          method: 'POST',
          body: formData
      }).then(response => {
          if (response.ok) {
              alert('Thank you for subscribing!');
              handleClose();
          } else {
              alert('Something went wrong. Please try again.');
          }
      }).catch(error => {
          console.error('Error submitting newsletter popup form:', error);
          alert('Something went wrong. Please try again.');
      });
      */
      
      // Placeholder alert. Remove this when you uncomment the fetch call.
      alert('Thank you for subscribing!');
      handleClose();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div id="newsletter-popup" className="bg-brand-white dark:bg-brand-dark-card rounded-lg shadow-2xl p-8 max-w-md w-full relative text-center animate-fade-in-up">
        <button onClick={handleClose} className="absolute top-4 right-4 text-gray-500 hover:text-brand-text-light dark:hover:text-brand-text-dark">
          <X size={24} />
        </button>
        <div className="mx-auto w-16 h-16 rounded-full bg-brand-primary/20 flex items-center justify-center mb-4">
            <Mail size={32} className="text-brand-primary" />
        </div>
        <h2 className="text-2xl font-bold font-heading text-brand-text-light dark:text-brand-text-dark">Join My Inner Circle</h2>
        <p className="mt-2 text-brand-text-light/80 dark:text-brand-text-dark/80">
          Get exclusive productivity tips, business insights, and special offers delivered right to your inbox.
        </p>
        <form onSubmit={handleFormSubmit} className="mt-6 flex flex-col gap-4">
          <input 
            type="email" 
            name="email"
            placeholder="Your best email address" 
            required
            className="w-full px-4 py-3 bg-brand-background dark:bg-brand-dark-bg border border-brand-primary/20 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent"
          />
          <button type="submit" className="w-full bg-brand-primary text-brand-white font-semibold py-3 rounded-lg hover:bg-brand-secondary transition-opacity duration-300 shadow-md hover:shadow-lg hover:shadow-brand-primary/40">
            Subscribe Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewsletterPopup;