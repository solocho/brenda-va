
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import TestimonialSlider from '../components/TestimonialSlider';
import { SERVICES_OVERVIEW, TECH_STACK } from '../constants';
import { CheckCircle } from 'lucide-react';

// You can easily change the hero image by replacing the URL in the line below.
const HERO_IMAGE_URL = '/hero.jpg';

const HomePage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section
        className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-white"
        style={{ 
          backgroundImage: `url('${HERO_IMAGE_URL}')`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 p-6">
          <h1 className="text-4xl md:text-6xl font-heading font-bold drop-shadow-lg">
            Hey, I’m Brenda Callen
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl drop-shadow-md">
            Your reliable virtual assistant helping you stay organized, efficient, and stress-free.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/work-with-me" variant="primary">💬 Book a Free Consultation</Button>
            <Button to="/services" variant="secondary" className="border-white text-white hover:bg-white hover:text-brand-primary">✨ See My Services</Button>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 bg-brand-background dark:bg-brand-dark-bg">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">How I Can Help You</h2>
          <p className="mt-4 max-w-2xl mx-auto text-brand-text-light/80 dark:text-brand-text-dark/80">Free up your time to focus on what truly matters for your business growth.</p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_OVERVIEW.slice(0, 3).map((service, index) => (
              <div key={index} className="bg-brand-white dark:bg-brand-dark-card p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center">
                <div className="inline-block p-4 bg-brand-primary/10 rounded-full mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">{service.title}</h3>
                <p className="mt-2 text-brand-text-light/80 dark:text-brand-text-dark/80">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Me Section */}
      <section className="py-20 bg-brand-white dark:bg-brand-dark-card">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">A Partnership Built on Trust & Efficiency</h2>
            <p className="mt-4 text-brand-text-light/80 dark:text-brand-text-dark/80">
              As a dedicated professional from Kenya, I bring not just skills but a commitment to your success. I integrate seamlessly into your team, learning your processes and anticipating your needs to provide proactive support. Let's build a productive partnership that allows you to thrive.
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-3"><CheckCircle className="text-brand-primary" /> Proactive & reliable support</li>
              <li className="flex items-center gap-3"><CheckCircle className="text-brand-primary" /> Clear and consistent communication</li>
              <li className="flex items-center gap-3"><CheckCircle className="text-brand-primary" /> Commitment to your business goals</li>
            </ul>
            <Button to="/about" variant="primary" className="mt-8">More About Me</Button>
          </div>
          <div className="order-1 md:order-2">
            <img src="a.png" alt="Brenda Callen" className="rounded-xl shadow-2xl w-full h-auto object-cover" />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-brand-background dark:bg-brand-dark-bg">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">What My Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-brand-text-light/80 dark:text-brand-text-dark/80">Real results from entrepreneurs just like you.</p>
          <div className="mt-12">
            <TestimonialSlider />
          </div>
        </div>
      </section>
      
      {/* Tech Stack Section */}
      <section className="py-20 bg-brand-white dark:bg-brand-dark-card">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">My Tech Stack</h2>
          <p className="mt-4 max-w-2xl mx-auto text-brand-text-light/80 dark:text-brand-text-dark/80">Proficient with the tools your business already loves and relies on.</p>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
            {TECH_STACK.map((tool) => (
              <div key={tool.name} className="bg-brand-background dark:bg-brand-dark-bg p-6 rounded-lg shadow-sm group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 text-center">
                <h3 className="text-lg font-bold font-heading text-brand-text-light dark:text-brand-text-dark">{tool.name}</h3>
                <p className="mt-1 text-sm text-brand-text-light/70 dark:text-brand-text-dark/70">{tool.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <Button to="/services" variant="secondary">See All My Skills</Button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-brand-primary text-brand-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold">Let’s take those tasks off your plate.</h2>
          <p className="mt-4 max-w-xl mx-auto">Ready to reclaim your time and focus on what you do best? I'm here to help.</p>
          <Button to="/work-with-me" variant="secondary" className="mt-8 border-white text-white hover:bg-white hover:text-brand-primary">Let's Get Started</Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;