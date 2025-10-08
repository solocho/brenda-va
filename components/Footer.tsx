import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram, MessageSquare } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-white dark:bg-brand-dark-bg border-t border-brand-primary/20">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="lg:col-span-1">
                        <h3 className="text-xl font-heading font-bold text-brand-text-light dark:text-brand-primary">Brenda Callen</h3>
                        <p className="mt-2 text-sm text-brand-text-light/70 dark:text-brand-text-dark/70">Your reliable partner in productivity and organization.</p>
                        <div className="flex mt-4 space-x-4">
                            <a href="#" aria-label="LinkedIn" className="text-gray-500 hover:text-brand-primary transition-colors"><Linkedin /></a>
                            <a href="#" aria-label="Instagram" className="text-gray-500 hover:text-brand-primary transition-colors"><Instagram /></a>
                            <a href="https://wa.me/254717858614" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-gray-500 hover:text-brand-primary transition-colors"><MessageSquare /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold font-heading text-brand-text-light dark:text-brand-text-dark">Quick Links</h4>
                        <ul className="mt-4 space-y-2">
                            {NAV_LINKS.slice(0,5).map(link => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-sm text-brand-text-light/70 dark:text-brand-text-dark/70 hover:text-brand-primary">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-brand-primary/20 text-center text-sm text-gray-500 dark:text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Brenda Callen. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;