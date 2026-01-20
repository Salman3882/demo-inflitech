'use client';

import React from 'react';

export default function TestimonialsSection() {
  return (
    <section className="relative py-16 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-48 h-48 bg-gradient-to-br from-sky-100 to-transparent rounded-full opacity-30 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gradient-to-br from-indigo-100 to-transparent rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full mb-6">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-brand-secondary">Success Stories</span>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-secondary mb-4">
            What Empire Builders
            <span className="block gradient-text-animated bg-clip-text text-transparent">
              Say About Us
            </span>
          </h2>
          <p className="text-base text-secondary max-w-2xl mx-auto leading-relaxed">
            Real businesses. Real results. Real transformations that changed everything.
          </p>
        </div>

        {/* Complex Testimonials Layout */}
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          {/* Featured Testimonial */}
          <div className="lg:col-span-7">
            <div className="card-professional p-6 h-full relative">
              {/* Quote Mark */}
              <div className="absolute top-5 right-5 w-12 h-12 gradient-brand-bg rounded-xl flex items-center justify-center opacity-10">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                </svg>
              </div>

              <div className="mb-6">
                <p className="text-lg font-light text-brand-secondary leading-relaxed mb-4">
                  "These guys didn't just build us a website – they built us a <strong>money-making machine</strong>. 
                  Our revenue jumped 400% in the first quarter. They understand business, not just code."
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 gradient-brand-bg rounded-xl flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">SM</span>
                    </div>
                    <div>
                      <div className="font-semibold text-brand-secondary text-sm">Sarah Mitchell</div>
                      <div className="text-xs text-secondary">CEO, TechFlow Solutions</div>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-xs text-tertiary">Series B • </span>
                        <span className="text-xs font-semibold text-brand-primary">$2M ARR</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Company Logo Placeholder */}
                  <div className="glass p-4 rounded-xl">
                    <div className="w-12 h-8 bg-gradient-to-r from-sky-200 to-indigo-200 rounded"></div>
                  </div>
                </div>
              </div>

              {/* Results Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-primary">400%</div>
                  <div className="text-xs text-secondary">Revenue Growth</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-secondary">3x</div>
                  <div className="text-xs text-secondary">User Engagement</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-tertiary">90 days</div>
                  <div className="text-xs text-secondary">Time to Launch</div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Testimonials Stack */}
          <div className="lg:col-span-5 space-y-6">
            {/* Testimonial 2 */}
            <div className="card p-6 hover:glow transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 gradient-secondary-bg rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">MR</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold text-brand-secondary">Marcus Rodriguez</div>
                  <div className="text-sm text-secondary">Founder, GreenMarket</div>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-secondary leading-relaxed mb-4">
                "From zero to $500K in 6 months. Their e-commerce platform is a conversion machine. 
                Every dollar invested returned 10x."
              </p>
              <div className="flex justify-between items-center text-xs text-tertiary">
                <span>E-commerce Platform</span>
                <span className="font-semibold text-emerald-600">$500K Revenue</span>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="card p-6 hover:glow transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">AC</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold text-brand-secondary">Alex Chen</div>
                  <div className="text-sm text-secondary">CTO, CryptoFlow</div>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-secondary leading-relaxed mb-4">
                "Scaled our fintech platform to process $10M+ monthly. Their code is bulletproof, 
                their vision is limitless."
              </p>
              <div className="flex justify-between items-center text-xs text-tertiary">
                <span>Fintech Platform</span>
                <span className="font-semibold text-purple-600">$10M Volume</span>
              </div>
            </div>

            {/* Testimonial 4 */}
            <div className="card p-6 hover:glow transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">LP</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold text-brand-secondary">Lisa Park</div>
                  <div className="text-sm text-secondary">VP Marketing, HealthTech</div>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-secondary leading-relaxed mb-4">
                "They transformed our healthcare startup into an industry leader. Professional, 
                fast, and results-driven."
              </p>
              <div className="flex justify-between items-center text-xs text-tertiary">
                <span>Healthcare Platform</span>
                <span className="font-semibold text-emerald-600">Industry Leader</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="text-center">
          <p className="text-sm text-tertiary mb-8">Trusted by companies that raised</p>
          <div className="flex justify-center items-center gap-12 opacity-60">
            <div className="glass p-4 rounded-xl">
              <div className="text-2xl font-bold text-brand-primary">$50M+</div>
              <div className="text-xs text-secondary">Total Funding</div>
            </div>
            <div className="glass p-4 rounded-xl">
              <div className="text-2xl font-bold text-brand-secondary">Series A-C</div>
              <div className="text-xs text-secondary">Investment Rounds</div>
            </div>
            <div className="glass p-4 rounded-xl">
              <div className="text-2xl font-bold text-brand-tertiary">Top VCs</div>
              <div className="text-xs text-secondary">Backed Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}