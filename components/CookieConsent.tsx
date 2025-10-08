import React, { useState, useEffect } from 'react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-brand-dark-bg text-brand-white p-4 z-50 flex flex-col md:flex-row items-center justify-center gap-4 animate-fade-in-up">
      <p className="text-sm text-center md:text-left">
        This website uses cookies to ensure you get the best experience. By continuing to browse, you agree to our use of cookies.
      </p>
      <button
        onClick={handleAccept}
        className="bg-brand-primary text-brand-white px-6 py-2 rounded-full font-semibold hover:opacity-80 transition-opacity duration-300 flex-shrink-0"
      >
        Got it!
      </button>
    </div>
  );
};

export default CookieConsent;