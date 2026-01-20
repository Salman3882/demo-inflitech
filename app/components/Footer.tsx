'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="relative bg-gray-50 text-gray-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 hero-grid opacity-10"></div>
      
      {/* Main Footer Content */}
      <div className="relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Complex Footer Grid */}
          <div className="grid lg:grid-cols-12 gap-6 mb-8">
            {/* Brand Section */}
            <div className="lg:col-span-4">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 gradient-brand-bg rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-sm">I</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">Infiltech</span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                  We don't just build websites. We build empires. Transform your vision into 
                  a revenue-generating machine that dominates your market.
                </p>
                
                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <div className="text-lg font-bold text-brand-primary">150+</div>
                    <div className="text-xs text-gray-500">Projects Launched</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-brand-secondary">$50M+</div>
                    <div className="text-xs text-gray-500">Revenue Generated</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-2">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">Services</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors duration-200 text-sm">
                    Full-Stack Development
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors duration-200 text-sm">
                    Brand Strategy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors duration-200 text-sm">
                    Growth Marketing
                  </a>
                </li>
  
                <li>
                  <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors duration-200 text-sm">
                    UI/UX Design
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-2">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">Company</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors duration-200 text-sm">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors duration-200 text-sm">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors duration-200 text-sm">
                    Case Studies
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors duration-200 text-sm">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors duration-200 text-sm">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

    

            {/* Contact & Newsletter */}
            <div className="lg:col-span-2">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">Stay Connected</h3>
              
              {/* Newsletter */}
              <div className="mb-4">
                <p className="text-gray-600 text-xs mb-2">
                  Get weekly insights on building digital empires.
                </p>
                <div className="flex gap-1.5">
                  <input 
                    type="email" 
                    placeholder="Your email"
                    className="flex-1 px-2.5 py-1.5 bg-white border border-gray-300 rounded-md text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
                  />
                  <button className="px-3 py-1.5 gradient-brand-bg rounded-md text-xs font-medium text-white hover:scale-105 transition-transform">
                    →
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-2">
                <a href="#" className="flex items-center gap-2.5 text-gray-600 hover:text-brand-primary transition-colors duration-200 group">
                  <div className="w-6 h-6 bg-gray-100 rounded-md flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </div>
                  <span className="text-xs">Twitter</span>
                </a>
                
                <a href="#" className="flex items-center gap-2.5 text-gray-600 hover:text-brand-primary transition-colors duration-200 group">
                  <div className="w-6 h-6 bg-gray-100 rounded-md flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <span className="text-xs">LinkedIn</span>
                </a>
                
                <a href="#" className="flex items-center gap-2.5 text-gray-600 hover:text-brand-primary transition-colors duration-200 group">
                  <div className="w-6 h-6 bg-gray-100 rounded-md flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.741 2.82c-.269 1.046-.997 2.357-1.487 3.156C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                  </div>
                  <span className="text-xs">Pinterest</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-gray-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="text-gray-500 text-xs">
                © 2026 Infiltech. All rights reserved. Building digital empires since 2020.
              </div>
              
              <div className="flex items-center gap-4">
                <a href="#" className="text-gray-500 hover:text-brand-primary transition-colors text-xs">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-500 hover:text-brand-primary transition-colors text-xs">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-500 hover:text-brand-primary transition-colors text-xs">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Action */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="w-12 h-12 gradient-brand-bg rounded-xl flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all duration-300 group">
            <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}