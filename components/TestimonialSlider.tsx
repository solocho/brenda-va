import React, { useState, useEffect, useCallback } from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, [nextSlide]);

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <div className="relative w-full max-w-3xl mx-auto bg-brand-white dark:bg-brand-dark-card p-8 md:p-12 rounded-xl shadow-lg overflow-hidden">
      <div className="absolute top-0 left-0 -mt-4 -ml-4">
          <Quote className="w-16 h-16 text-brand-primary/20" />
      </div>
      <div className="relative z-10">
        <div className="min-h-[120px] md:min-h-[100px] flex items-center">
            <p className="text-lg md:text-xl italic text-brand-text-light dark:text-brand-text-dark text-center">
                "{currentTestimonial.quote}"
            </p>
        </div>
        <div className="mt-8 flex flex-col items-center text-center">
          <img
            src={currentTestimonial.avatar}
            alt={currentTestimonial.name}
            className="w-16 h-16 rounded-full object-cover border-4 border-brand-primary"
          />
          <h4 className="mt-4 text-lg font-bold font-heading text-brand-text-light dark:text-brand-text-dark">
            {currentTestimonial.name}
          </h4>
          <p className="text-sm text-brand-primary">{currentTestimonial.title}</p>
        </div>
      </div>
      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-brand-background hover:bg-brand-primary/20 dark:bg-brand-dark-bg dark:hover:bg-brand-primary/20 transition-colors" aria-label="Previous testimonial">
        <ChevronLeft size={24} />
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-brand-background hover:bg-brand-primary/20 dark:bg-brand-dark-bg dark:hover:bg-brand-primary/20 transition-colors" aria-label="Next testimonial">
        <ChevronRight size={24} />
      </button>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {TESTIMONIALS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              currentIndex === index ? 'bg-brand-primary scale-125' : 'bg-brand-primary/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;