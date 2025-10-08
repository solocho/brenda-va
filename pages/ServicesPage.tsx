import React from 'react';
import { ALL_SERVICES } from '../constants';
import Button from '../components/Button';
import { Check } from 'lucide-react';

const ServicesPage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Intro Section */}
      <section className="py-20 text-center bg-brand-background dark:bg-brand-dark-bg">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">My Services</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-text-light/80 dark:text-brand-text-dark/80">
            I tailor my support to fit your workflow perfectly. Whether you need ongoing assistance or help with a one-time project, I have a solution for you.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ALL_SERVICES.map((service, index) => (
              <div key={index} className="bg-brand-white dark:bg-brand-dark-card rounded-xl shadow-lg p-8 flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex-shrink-0">
                  <div className="inline-block p-4 bg-brand-primary/10 rounded-full mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">{service.title}</h3>
                </div>
                <p className="mt-2 text-brand-text-light/80 dark:text-brand-text-dark/80 flex-grow">{service.description}</p>
                <div className="mt-6">
                  {/* n8n Webhook Integration: This button could link to a contact form with the service pre-filled, or trigger a specific n8n workflow. */}
                  <Button to="/work-with-me" variant="secondary">Request Quote</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Package Tiers Section */}
      <section className="py-20 bg-brand-background dark:bg-brand-dark-bg">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Support Packages</h2>
            <p className="mt-4 max-w-2xl mx-auto text-brand-text-light/80 dark:text-brand-text-dark/80">Choose a monthly retainer package that suits your business needs. Custom packages are also available.</p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Starter Package */}
                <div className="border-2 border-brand-primary/30 bg-brand-white dark:bg-brand-dark-card rounded-xl shadow-lg p-8 flex flex-col">
                    <h3 className="text-2xl font-heading font-bold text-brand-primary">Starter</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">For entrepreneurs getting started.</p>
                    <p className="text-4xl font-bold font-heading my-6 text-brand-text-light dark:text-brand-text-dark">$200<span className="text-lg font-normal">/mo</span></p>
                    <ul className="space-y-3 text-left flex-grow">
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> 10 hours/month</li>
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> Core Admin Tasks</li>
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> Email Support</li>
                    </ul>
                    <Button to="/work-with-me" variant="secondary" className="mt-8">Choose Starter</Button>
                </div>
                {/* Pro Package */}
                <div className="border-2 border-brand-primary bg-brand-white dark:bg-brand-dark-card rounded-xl shadow-2xl p-8 flex flex-col transform md:scale-105">
                     <span className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-brand-primary text-brand-white text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>
                    <h3 className="text-2xl font-heading font-bold text-brand-primary">Pro</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">For growing businesses.</p>
                    <p className="text-4xl font-bold font-heading my-6 text-brand-text-light dark:text-brand-text-dark">$350<span className="text-lg font-normal">/mo</span></p>
                    <ul className="space-y-3 text-left flex-grow">
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> 20 hours/month</li>
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> Everything in Starter</li>
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> Social Media Scheduling</li>
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> Priority Support</li>
                    </ul>
                    <Button to="/work-with-me" variant="primary" className="mt-8">Choose Pro</Button>
                </div>
                {/* Elite Package */}
                <div className="border-2 border-brand-primary/30 bg-brand-white dark:bg-brand-dark-card rounded-xl shadow-lg p-8 flex flex-col">
                    <h3 className="text-2xl font-heading font-bold text-brand-primary">Elite</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">For established operations.</p>
                    <p className="text-4xl font-bold font-heading my-6 text-brand-text-light dark:text-brand-text-dark">$500<span className="text-lg font-normal">/mo</span></p>
                    <ul className="space-y-3 text-left flex-grow">
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> 40 hours/month</li>
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> Everything in Pro</li>
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> Basic Automation Setup</li>
                        <li className="flex items-center gap-2"><Check className="text-brand-primary" size={18}/> Dedicated Support</li>
                    </ul>
                    <Button to="/work-with-me" variant="secondary" className="mt-8">Choose Elite</Button>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;