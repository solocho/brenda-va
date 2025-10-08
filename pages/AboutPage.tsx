import React from 'react';
import { TIMELINE_EVENTS } from '../constants';
import Button from '../components/Button';
import { Award, Target, Coffee, Zap } from 'lucide-react';

// You can easily change the main "About Me" image by replacing the URL in the line below.
const ABOUT_IMAGE_URL = '/a.png';

const AboutPage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Section 1: Meet the Woman Behind the Workflow */}
      <section className="py-20 bg-brand-white dark:bg-brand-dark-card">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-3">
              <span className="text-brand-primary font-semibold">ABOUT ME</span>
              <h1 className="text-4xl md:text-5xl font-heading font-bold mt-2 text-brand-text-light dark:text-brand-text-dark">Experienced, Reliable &amp; Detail-Oriented</h1>
              <p className="mt-6 text-lg text-brand-text-light dark:text-brand-text-dark">
                Hello there! I’m Callen, an experienced, reliable, and detail-oriented Virtual Assistant with 6 years of expertise in executive assistance and administrative support for entrepreneurs, startups, and small businesses. I excel in time management, project coordination and client relationship management.
              </p>
              <p className="mt-4 text-brand-text-light/80 dark:text-brand-text-dark/80">
                I am Proficient in Google Workspace, Microsoft office, Trello, Asana, Squarespace, Google Calendar, Calendly and CRM tools. My services include email management, data entry, document preparation, research, social media management, and other tasks to keep your operations efficient and stress-free.
              </p>
              <Button to="#my-journey" variant="secondary" className="mt-8">
                Explore My Journey
              </Button>
            </div>
            <div className="md:col-span-2">
              <img src={ABOUT_IMAGE_URL} alt="Brenda Callen" className="rounded-xl shadow-2xl w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Timeline */}
      <section id="my-journey" className="py-20 bg-brand-background dark:bg-brand-dark-bg">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-brand-text-light dark:text-brand-text-dark">My Journey So Far</h2>
          <div className="mt-12 relative">
            {/* The vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-brand-primary/50"></div>
            
            {TIMELINE_EVENTS.map((event, index) => (
              <div key={index} className={`flex items-center w-full mb-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className={`bg-brand-white dark:bg-brand-dark-card p-6 rounded-lg shadow-lg ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <h3 className="text-xl font-heading font-bold text-brand-primary">{event.year}</h3>
                    <h4 className="font-semibold mt-1 text-brand-text-light dark:text-brand-text-dark">{event.title}</h4>
                    <p className="mt-2 text-sm text-brand-text-light/80 dark:text-brand-text-dark/80">{event.description}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-brand-primary rounded-full border-4 border-brand-background dark:border-brand-dark-bg"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Personal Touches */}
      <section className="py-20 bg-brand-white dark:bg-brand-dark-card">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">More Than Just a VA</h2>
            <p className="mt-4 max-w-2xl mx-auto text-brand-text-light/80 dark:text-brand-text-dark/80">When I'm not organizing inboxes, you can find me...</p>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="p-6 bg-brand-background dark:bg-brand-dark-bg rounded-lg">
                    <Coffee className="mx-auto text-brand-primary" size={32}/>
                    <p className="mt-3 font-semibold">Fueled by matcha + Notion dashboards 💚</p>
                </div>
                <div className="p-6 bg-brand-background dark:bg-brand-dark-bg rounded-lg">
                    <Zap className="mx-auto text-brand-primary" size={32}/>
                    <p className="mt-3 font-semibold">Exploring new automation tools for fun.</p>
                </div>
                <div className="p-6 bg-brand-background dark:bg-brand-dark-bg rounded-lg">
                    <Award className="mx-auto text-brand-primary" size={32}/>
                    <p className="mt-3 font-semibold">Cheering on fellow female entrepreneurs.</p>
                </div>
            </div>
             <div className="mt-16">
                <Button to="/work-with-me" variant="primary">Work With Me →</Button>
             </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;