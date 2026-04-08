import React from 'react';
import { Navbar } from './Navbar';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>{children}</main>
      <footer className="bg-white border-t border-slate-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 bg-indigo-600 rounded flex items-center justify-center">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <span className="text-xl font-bold text-slate-900">MetricsMule</span>
              </div>
              <p className="text-slate-500 max-w-sm">
                Unlock the power of AI with our curated prompts and marketing insights. 
                Helping you build a high-converting business in the digital age.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="/blog" className="text-slate-500 hover:text-indigo-600 transition-colors">Blog</a></li>
                <li><a href="/prompts" className="text-slate-500 hover:text-indigo-600 transition-colors">AI Prompts</a></li>
                <li><a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Newsletter</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Affiliate Disclosure</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} MetricsMule. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
