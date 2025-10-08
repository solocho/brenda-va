import React, { useEffect } from 'react';
import Button from '../components/Button';
import { ALL_SERVICES } from '../constants';

const WorkWithMePage: React.FC = () => {

  // Load the Calendly script when this component mounts
  useEffect(() => {
    const scriptUrl = 'https://assets.calendly.com/assets/external/widget.js';
    // Prevent adding the script multiple times
    if (document.querySelector(`script[src="${scriptUrl}"]`)) {
      return;
    }
    const script = document.createElement('script');
    script.src = scriptUrl;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // n8n Integration Point: "Work With Me" Contact Form
    // Uncomment the code below and replace the URL with your n8n contact form webhook.
    
    fetch('https://brendablablabla.app.n8n.cloud/webhook/contact-form', {
        method: 'POST',
        body: formData
    }).then(response => {
        if (response.ok) {
            alert('Thank you for your message! I will get back to you shortly.');
            form.reset();
        } else {
            alert('Something went wrong. Please try again.');
        }
    }).catch(error => {
        console.error('Error submitting contact form:', error);
        alert('Something went wrong. Please try again.');
    });
    

    // Placeholder alert. Remove this when you uncomment the fetch call.
    alert('Thank you for your message! I will get back to you shortly.');
    form.reset();
  };

  return (
    <div className="animate-fade-in">
      {/* Intro Section */}
      <section className="py-20 text-center bg-brand-background dark:bg-brand-dark-bg">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Let's Make It Official</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-text-light/80 dark:text-brand-text-dark/80">
            I’d love to help you scale smoothly. Fill out the form below, book a call directly, or send me a message on WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="bg-brand-white dark:bg-brand-dark-card p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Send Me a Message</h2>
            <form onSubmit={handleFormSubmit} className="mt-6 space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Name</label>
                <input type="text" id="name" name="name" required className="mt-1 block w-full px-4 py-3 bg-brand-background dark:bg-brand-dark-bg border border-brand-primary/20 rounded-lg focus:ring-brand-primary focus:border-brand-primary" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Email</label>
                <input type="email" id="email" name="email" required className="mt-1 block w-full px-4 py-3 bg-brand-background dark:bg-brand-dark-bg border border-brand-primary/20 rounded-lg focus:ring-brand-primary focus:border-brand-primary" />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Service Type</label>
                <select id="service" name="service" required className="mt-1 block w-full px-4 py-3 bg-brand-background dark:bg-brand-dark-bg border border-brand-primary/20 rounded-lg focus:ring-brand-primary focus:border-brand-primary">
                  <option value="">Select a service</option>
                  {ALL_SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Budget Range (USD/month)</label>
                <select id="budget" name="budget" className="mt-1 block w-full px-4 py-3 bg-brand-background dark:bg-brand-dark-bg border border-brand-primary/20 rounded-lg focus:ring-brand-primary focus:border-brand-primary">
                  <option value="">Select a range</option>
                  <option value="<500">&lt; $500</option>
                  <option value="500-1000">$500 - $1000</option>
                  <option value="1000-2000">$1000 - $2000</option>
                  <option value=">2000">&gt; $2000</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Message</label>
                <textarea id="message" name="message" rows={4} required className="mt-1 block w-full px-4 py-3 bg-brand-background dark:bg-brand-dark-bg border border-brand-primary/20 rounded-lg focus:ring-brand-primary focus:border-brand-primary"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-brand-primary text-brand-white font-semibold py-3 px-6 rounded-lg hover:bg-brand-secondary transition-opacity duration-300 shadow-md hover:shadow-lg hover:shadow-brand-primary/40">
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
          
          {/* Booking & WhatsApp */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Book a Free Consultation</h2>
              <p className="mt-2 text-brand-text-light/80 dark:text-brand-text-dark/80">Find a time that works for you on my calendar.</p>
              {/* Calendly Embed */}
              <div 
                className="calendly-inline-widget mt-6 rounded-lg overflow-hidden shadow-lg"
                data-url="https://calendly.com/callenbrenda614/15-minute-free-consultation"
                style={{ minWidth: '320px', height: '700px' }}
              ></div>
            </div>
            <div>
              <h2 className="text-2xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Or Chat on WhatsApp</h2>
              <p className="mt-2 text-brand-text-light/80 dark:text-brand-text-dark/80">Prefer a quick chat? Send me a message directly.</p>
              <a 
                href="https://wa.me/254717858614"
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-6 inline-block w-full text-center bg-green-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-green-600 transition-colors duration-300"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorkWithMePage;