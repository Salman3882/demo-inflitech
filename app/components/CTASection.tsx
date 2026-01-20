'use client';

import React from 'react';

export default function CTASection() {
  return (
    <section className="relative py-16 bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-sky-500/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-indigo-500/15 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 hero-grid opacity-15"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main CTA Content */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 shadow-sm mb-6">
            <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-gray-700">Ready to Build?</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Your Empire
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600">
              Starts Here
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
            Stop dreaming. Start building. Join the entrepreneurs who turned their vision 
            into million-dollar businesses with our proven system.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-12">
            <a href="/contact" className="btn btn-primary min-w-[160px] text-sm font-medium rounded-xl transition-all duration-300 hover:scale-105 gradient-brand-bg text-white shadow-md px-6 py-3 text-center no-underline inline-flex items-center justify-center">
              Start Your Empire
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            
            <button className="btn min-w-[140px] text-sm rounded-xl transition-all duration-300 hover:scale-105 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 hover:border-gray-400 px-6 py-3 shadow-sm">
              Book Strategy Call
            </button>
          </div>
        </div>

        {/* Complex Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Side - Process Preview */}
          <div className="lg:col-span-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">What Happens Next</h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 gradient-brand-bg rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-xs">1</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">Strategy Session</div>
                    <div className="text-gray-500 text-xs">15-min discovery call</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-slate-600 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">Custom Proposal</div>
                    <div className="text-slate-300 text-xs">Tailored to your goals</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-slate-600 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">Empire Building</div>
                    <div className="text-slate-300 text-xs">90-day transformation</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center - Value Props */}
          <div className="lg:col-span-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Why Choose Us</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">150+ Successful Launches</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">$50M+ Revenue Generated</span>
                </div>
                
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">98% Client Retention Rate</span>
                </div>
                
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">90-Day Launch Guarantee</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Info */}
          <div className="lg:col-span-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Get In Touch</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 gradient-brand-bg rounded-lg flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-gray-900 font-medium text-sm">Email</div>
                    <div className="text-gray-600 text-xs">hello@infiltech.com</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 gradient-brand-bg rounded-lg flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-gray-900 font-medium text-sm">Response Time</div>
                    <div className="text-gray-600 text-xs">Within 24 hours</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof Bar */}
        <div className="mt-12 pt-6 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-gray-600 text-sm">
              Trusted by startups that raised over $50M in funding
            </div>
            
            <div className="flex items-center gap-6 opacity-50">
              <div className="text-gray-400 font-medium text-sm">SERIES A</div>
              <div className="text-gray-400 font-medium text-sm">SERIES B</div>
              <div className="text-gray-400 font-medium text-sm">SERIES C</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}