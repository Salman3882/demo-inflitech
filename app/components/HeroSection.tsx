'use client';

import React from 'react';
import Button from './Button';
export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-white pt-16">
      
      {/* Background geometric elements */}
      <div className="absolute inset-0">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0" style={{backgroundImage: 'linear-gradient(to right, #000000 1px, transparent 1px), linear-gradient(to bottom, #000000 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.06}}></div>
        
        {/* Floating UI elements - top right */}
        <div className="absolute top-16 right-8 md:right-16 lg:right-24">
          <div className="glass rounded-xl p-3 shadow-lg transform rotate-3 hover:rotate-0 transition-all duration-500 hover:glow">
            <div className="w-12 h-2.5 rounded-full mb-2 gradient-brand-bg animate-pulse"></div>
            <div className="w-10 h-1.5 rounded-full bg-slate-300"></div>
            <div className="w-6 h-1 rounded-full bg-slate-200 mt-1"></div>
          </div>
        </div>
        
        {/* Floating UI elements - left side */}
        <div className="absolute top-1/3 left-3 md:left-8 lg:left-16">
          <div className="glass rounded-xl p-2.5 shadow-lg transform -rotate-2 hover:rotate-0 transition-all duration-500 hover:glow-secondary">
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></div>
              <div className="w-6 h-1 rounded-full bg-slate-300"></div>
            </div>
            <div className="w-8 h-1 rounded-full bg-slate-200"></div>
            <div className="w-5 h-0.5 rounded-full bg-slate-100 mt-1"></div>
          </div>
        </div>

        {/* Subtle connecting lines */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <svg width="600" height="400" className="opacity-15">
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#000000" stopOpacity={0.6} />
                <stop offset="50%" stopColor="#000000" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#000000" stopOpacity={0.3} />
              </linearGradient>
            </defs>
            <path d="M100,200 Q300,100 500,200" stroke="url(#lineGrad)" strokeWidth="2" fill="none" />
            <path d="M150,300 Q350,200 550,300" stroke="url(#lineGrad)" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto text-center z-10 relative">
        {/* Service badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <div className="glass rounded-full px-3 py-1.5 text-xs font-medium text-brand-primary border border-sky-200 hover:border-brand-primary transition-colors duration-300">
            Web
          </div>
          <div className="glass rounded-full px-3 py-1.5 text-xs font-medium text-brand-secondary border border-slate-200 hover:border-brand-secondary transition-colors duration-300">
            Mobile
          </div>
          <div className="glass rounded-full px-3 py-1.5 text-xs font-medium text-brand-tertiary border border-indigo-200 hover:border-brand-tertiary transition-colors duration-300">
            SaaS
          </div>
        </div>
        
        {/* Main headline */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold uppercase tracking-tight mb-6">
            <span className="block leading-none mb-3 text-brand-secondary">
              WE BUILD FAST.
            </span>
            <span className="block leading-none">
              <span className="text-brand-secondary">WE BUILD </span>
              <span className="bg-clip-text text-transparent font-bold gradient-text-animated">
                RIGHT.
              </span>
            </span>
          </h1>
          
          {/* Enhanced Subtitle */}
          <p className="text-lg sm:text-xl mt-6 max-w-4xl mx-auto leading-relaxed font-light text-secondary">
        
            <span className="text-base text-tertiary block">
              From zero to market domination in 90 days. Enterprise-grade solutions that generate real revenue.
            </span>
          </p>
        </div>



        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="/contact" className="btn btn-primary min-w-[180px] text-base font-semibold rounded-xl transition-all duration-300 gradient-brand-bg text-white shadow-lg px-8 py-3 text-center no-underline">
            BUILD MY EMPIRE
          </a>
        </div>
      </div>
    </section>
  );
}