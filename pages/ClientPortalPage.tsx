import React from 'react';
import { Lock, FileText, CreditCard } from 'lucide-react';

const ClientPortalPage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // This is a placeholder for actual authentication logic
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-brand-background dark:bg-brand-dark-bg p-6 animate-fade-in">
        <div className="max-w-md w-full bg-brand-white dark:bg-brand-dark-card p-8 rounded-xl shadow-lg text-center">
          <Lock className="mx-auto text-brand-primary" size={40} />
          <h1 className="text-3xl font-heading font-bold mt-4 text-brand-text-light dark:text-brand-text-dark">Client Portal Login</h1>
          <p className="mt-2 text-brand-text-light/80 dark:text-brand-text-dark/80">Access your project dashboard.</p>
          <form onSubmit={handleLogin} className="mt-8 text-left space-y-6">
            <div>
              <label htmlFor="client-email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Email</label>
              <input type="email" id="client-email" defaultValue="client@example.com" className="mt-1 block w-full px-4 py-3 bg-brand-background dark:bg-brand-dark-bg border-transparent rounded-lg focus:ring-brand-primary focus:border-brand-primary" />
            </div>
            <div>
              <label htmlFor="client-password" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Password</label>
              <input type="password" id="client-password" defaultValue="password" className="mt-1 block w-full px-4 py-3 bg-brand-background dark:bg-brand-dark-bg border-transparent rounded-lg focus:ring-brand-primary focus:border-brand-primary" />
            </div>
            <button type="submit" className="w-full bg-brand-primary text-brand-white font-semibold py-3 px-6 rounded-lg hover:bg-brand-secondary transition-opacity duration-300">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <section className="py-20 bg-brand-background dark:bg-brand-dark-bg">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center">
             <h1 className="text-4xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Welcome, Client!</h1>
             <button onClick={() => setIsLoggedIn(false)} className="text-sm text-brand-primary hover:underline">Logout</button>
          </div>
          <p className="mt-2 text-brand-text-light/80 dark:text-brand-text-dark/80">Here’s an overview of our ongoing work together.</p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Ongoing Tasks */}
            <div className="bg-brand-white dark:bg-brand-dark-card p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-4">
                <FileText className="text-brand-primary" size={24} />
                <h2 className="text-xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Ongoing Tasks</h2>
              </div>
              <ul className="mt-4 space-y-3 list-disc list-inside text-brand-text-light/80 dark:text-brand-text-dark/80">
                <li>Draft Q3 social media calendar</li>
                <li>Research competitor marketing strategies</li>
                <li>Update contact database</li>
              </ul>
            </div>

            {/* Uploaded Files */}
            <div className="bg-brand-white dark:bg-brand-dark-card p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-4">
                <FileText className="text-brand-primary" size={24} />
                <h2 className="text-xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Uploaded Files</h2>
              </div>
              <ul className="mt-4 space-y-3 text-brand-text-light/80 dark:text-brand-text-dark/80">
                  <li className="hover:text-brand-primary cursor-pointer">Q2 Performance Report.pdf</li>
                  <li className="hover:text-brand-primary cursor-pointer">Brand Assets.zip</li>
              </ul>
            </div>
            
            {/* Payments */}
            <div className="bg-brand-white dark:bg-brand-dark-card p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-4">
                <CreditCard className="text-brand-primary" size={24} />
                <h2 className="text-xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Payments</h2>
              </div>
              <p className="mt-4 text-brand-text-light/80 dark:text-brand-text-dark/80">Invoice #1234 due: <strong>Oct 31, 2024</strong></p>
              <div className="mt-4 space-y-3">
                {/* Payment Integration Placeholders */}
                <button className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700">Pay with Stripe</button>
                <button className="w-full bg-yellow-400 text-black font-semibold py-2 rounded-lg hover:bg-yellow-500">Pay with PayPal</button>
                <button className="w-full bg-green-500 text-white font-semibold py-2 rounded-lg hover:bg-green-600">Pay with M-Pesa</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientPortalPage;