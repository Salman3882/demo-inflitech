'use client';

import React from 'react';

export default function ServicesSection() {
  return (
    <section className="relative py-16 bg-gradient-to-br from-slate-50 to-sky-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-16 right-16 w-72 h-72 bg-gradient-to-br from-sky-100 to-indigo-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-16 left-16 w-60 h-60 bg-gradient-to-br from-slate-100 to-sky-100 rounded-full opacity-30 blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/60 backdrop-blur-sm rounded-full border border-sky-200 mb-6">
            <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-brand-secondary">What We Build</span>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-secondary mb-4">
            We Don't Just Build Websites.
            <span className="block gradient-text-animated bg-clip-text text-transparent">
              We Build Empires.
            </span>
          </h2>
          <p className="text-base text-secondary max-w-2xl mx-auto leading-relaxed">
            From concept to conversion, we craft digital ecosystems that transform startups into industry leaders.
          </p>
        </div>

        {/* Complex Services Grid */}
        <div className="grid lg:grid-cols-12 gap-6 mb-16">
          {/* Main Featured Service */}
          <div className="lg:col-span-7 relative">
            <div className="card-professional p-6 h-full">
              <div className="flex items-start justify-between mb-5">
                <div className="flex-1">
                  <div className="w-10 h-10 gradient-brand-bg rounded-xl flex items-center justify-center mb-3">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-brand-secondary mb-3">Full-Stack Development</h3>
                  <p className="text-secondary mb-5 leading-relaxed text-sm">
                    Enterprise-grade web applications that scale with your ambitions. From MVP to millions of users, 
                    we build the technical foundation for your business success.
                  </p>
                </div>
              </div>
              
              {/* Tech Stack Showcase */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                <div className="glass p-2.5 rounded-lg text-center hover:glow transition-all duration-300">
                  <div className="w-7 h-7 mx-auto mb-1.5 gradient-brand-bg rounded-lg flex items-center justify-center">
                    <span className="text-white font-semibold text-xs">R</span>
                  </div>
                  <span className="text-xs font-medium text-brand-secondary">React</span>
                </div>
                <div className="glass p-2.5 rounded-lg text-center hover:glow transition-all duration-300">
                  <div className="w-8 h-8 mx-auto mb-2 bg-slate-800 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xs">N</span>
                  </div>
                  <span className="text-xs font-medium text-brand-secondary">Next.js</span>
                </div>
                <div className="glass p-3 rounded-xl text-center hover:glow transition-all duration-300">
                  <div className="w-8 h-8 mx-auto mb-2 bg-green-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xs">N</span>
                  </div>
                  <span className="text-xs font-medium text-brand-secondary">Node.js</span>
                </div>
                <div className="glass p-3 rounded-xl text-center hover:glow transition-all duration-300">
                  <div className="w-8 h-8 mx-auto mb-2 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xs">TS</span>
                  </div>
                  <span className="text-xs font-medium text-brand-secondary">TypeScript</span>
                </div>
              </div>

              {/* Metrics */}
              <div className="flex items-center gap-6 pt-6 border-t border-slate-200">
                <div>
                  <div className="text-2xl font-bold text-brand-primary">99.9%</div>
                  <div className="text-xs text-secondary">Uptime</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-brand-secondary">500ms</div>
                  <div className="text-xs text-secondary">Load Time</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-brand-tertiary">100+</div>
                  <div className="text-xs text-secondary">Projects</div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Services */}
          <div className="lg:col-span-5 space-y-6">
            {/* Brand Strategy */}
            <div className="card p-6 hover:glow transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 gradient-secondary-bg rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-brand-secondary">Brand Strategy</h3>
                  <p className="text-sm text-secondary">Identity that converts</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-tertiary">Logo • Colors • Voice</span>
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-sky-200 to-indigo-200"></div>
              </div>
            </div>

            {/* Digital Marketing */}
            <div className="card p-6 hover:glow transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-brand-secondary">Growth Marketing</h3>
                  <p className="text-sm text-secondary">Traffic that pays bills</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-tertiary">SEO • Ads • Social</span>
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-200 to-purple-200"></div>
              </div>
            </div>

            {/* Analytics & Optimization */}
            <div className="card p-6 hover:glow transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-brand-secondary">Data Analytics</h3>
                  <p className="text-sm text-secondary">Insights that drive growth</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-tertiary">Tracking • Reports • CRO</span>
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-emerald-200 to-teal-200"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Process Flow */}
        <div className="relative">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-brand-secondary mb-4">Our Battle-Tested Process</h3>
            <p className="text-secondary max-w-2xl mx-auto">
              From zero to market leader in 90 days. Here's how we turn your vision into a revenue-generating machine.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-200 via-indigo-200 to-sky-200"></div>
            
            {/* Process Steps */}
            <div className="text-center relative">
              <div className="w-16 h-16 gradient-brand-bg rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-brand">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h4 className="font-bold text-brand-secondary mb-2">Discovery</h4>
              <p className="text-sm text-secondary">Deep dive into your market, competitors, and opportunities</p>
            </div>

            <div className="text-center relative">
              <div className="w-16 h-16 gradient-secondary-bg rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-secondary">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h4 className="font-bold text-brand-secondary mb-2">Strategy</h4>
              <p className="text-sm text-secondary">Craft a winning roadmap with clear milestones and metrics</p>
            </div>

            <div className="text-center relative">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h4 className="font-bold text-brand-secondary mb-2">Execute</h4>
              <p className="text-sm text-secondary">Build, test, and launch your digital empire</p>
            </div>

            <div className="text-center relative">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h4 className="font-bold text-brand-secondary mb-2">Scale</h4>
              <p className="text-sm text-secondary">Optimize, iterate, and dominate your market</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}