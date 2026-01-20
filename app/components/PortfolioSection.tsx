'use client';

import React from 'react';

export default function PortfolioSection() {
  return (
    <section className="relative py-16 bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 hero-grid opacity-20"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 glass-professional rounded-full mb-6">
            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-brand-secondary">Capabilities</span>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-secondary mb-4">
            Ready to Build
            <span className="block gradient-text-animated bg-clip-text text-transparent">
              Your Empire
            </span>
          </h2>
          <p className="text-base text-secondary max-w-2xl mx-auto leading-relaxed">
            From concept to launch, we have the expertise to transform your vision into a thriving digital business.
          </p>
        </div>

        {/* Complex Portfolio Grid */}
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          {/* Featured Project - Large */}
          <div className="lg:col-span-8 relative group">
            <div className="card-professional p-0 overflow-hidden h-full">
              {/* Project Image/Preview */}
              <div className="aspect-video bg-gradient-to-br from-sky-100 to-indigo-100 relative overflow-hidden">
                <div className="absolute inset-3 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 gradient-brand-bg rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                    </div>
                    <div className="text-xl font-semibold text-brand-secondary mb-1">Enterprise SaaS</div>
                    <div className="text-xs text-secondary">Platform Concept</div>
                  </div>
                </div>
                
                {/* <!-- Floating UI Elements --> */}
                <div className="absolute top-6 right-6 glass p-2.5 rounded-lg">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium">Ready</span>
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 flex gap-1.5">
                  <div className="glass p-1.5 rounded-md">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  </div>
                  <div className="glass p-1.5 rounded-md">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                  </div>
                  <div className="glass p-2 rounded-lg">
                    <div className="w-4 h-4 bg-purple-500 rounded"></div>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-brand-secondary mb-2">Enterprise SaaS Platform</h3>
                    <p className="text-secondary leading-relaxed mb-4">
                      We can build scalable SaaS platforms with modern tech stack, AI integration, 
                      and enterprise-grade infrastructure ready to serve thousands of users.
                    </p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-sky-100 text-sky-700 text-xs font-medium rounded-full">React</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full">Node.js</span>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">PostgreSQL</span>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">AWS</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">AI/ML</span>
                </div>

                {/* Target Results */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-primary">Scale</div>
                    <div className="text-xs text-secondary">Unlimited Growth</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-secondary">Revenue</div>
                    <div className="text-xs text-secondary">Maximize ROI</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-tertiary">Speed</div>
                    <div className="text-xs text-secondary">Fast Launch</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Projects */}
          <div className="lg:col-span-4 space-y-8">
            {/* E-commerce Project */}
            <div className="card hover:glow transition-all duration-300">
              <div className="aspect-video bg-gradient-to-br from-emerald-100 to-teal-100 relative overflow-hidden rounded-t-2xl">
                <div className="absolute inset-4 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <div className="text-lg font-bold text-brand-secondary">E-Commerce Pro</div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-brand-secondary mb-2">E-commerce Revolution</h3>
                <p className="text-sm text-secondary mb-4">
                  Zero to $500K in 6 months. Complete e-commerce ecosystem with AI recommendations.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    <div className="w-1 h-4 bg-emerald-500 rounded"></div>
                    <div className="w-1 h-4 bg-teal-500 rounded"></div>
                    <div className="w-1 h-4 bg-sky-500 rounded"></div>
                  </div>
                  <span className="text-xs text-tertiary">+400% conversion</span>
                </div>
              </div>
            </div>

            {/* Fintech Project */}
            <div className="card hover:glow transition-all duration-300">
              <div className="aspect-video bg-gradient-to-br from-purple-100 to-indigo-100 relative overflow-hidden rounded-t-2xl">
                <div className="absolute inset-4 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                    </div>
                    <div className="text-lg font-bold text-brand-secondary">CryptoFlow</div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-brand-secondary mb-2">Fintech Innovation</h3>
                <p className="text-sm text-secondary mb-4">
                  Blockchain-powered payment platform processing $10M+ monthly volume.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    <div className="w-1 h-4 bg-purple-500 rounded"></div>
                    <div className="w-1 h-4 bg-indigo-500 rounded"></div>
                    <div className="w-1 h-4 bg-blue-500 rounded"></div>
                  </div>
                  <span className="text-xs text-tertiary">$10M+ volume</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 py-12 border-t border-slate-200">
          <div className="text-center">
            <div className="text-4xl font-black text-brand-primary mb-2">150+</div>
            <div className="text-sm text-secondary mb-1">Projects Launched</div>
            <div className="w-16 h-1 bg-sky-200 rounded-full mx-auto"></div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-brand-secondary mb-2">$50M+</div>
            <div className="text-sm text-secondary mb-1">Revenue Generated</div>
            <div className="w-16 h-1 bg-slate-300 rounded-full mx-auto"></div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-brand-tertiary mb-2">98%</div>
            <div className="text-sm text-secondary mb-1">Client Retention</div>
            <div className="w-16 h-1 bg-indigo-200 rounded-full mx-auto"></div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-emerald-600 mb-2">24h</div>
            <div className="text-sm text-secondary mb-1">Average Response</div>
            <div className="w-16 h-1 bg-emerald-200 rounded-full mx-auto"></div>
          </div>
        </div>
      </div>
    </section>
  );
}