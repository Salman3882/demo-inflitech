'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image';

const projects = [
  {
    id: 1,
    title: "LM Elbiler",
    category: "E-commerce Platform",
    description: "An online platform for buying and selling cars with a seamless user experience focused on reliability and selection.",
    tags: ["E-commerce", "Automotive", "Full-Stack"],
    image: "/inflitech.png",
    color: "from-blue-500 to-indigo-600",
    metrics: { users: "15K+", conversion: "8.2%" }
  },
  {
    id: 2,
    title: "Beautylines Istanbul",
    category: "Healthcare Platform",
    description: "A leading clinic specializing in hair restoration and dental care, designed to combine innovation with patient-centric services.",
    tags: ["Healthcare", "Booking", "UI/UX"],
    image: "/beautylines.png",
    color: "from-emerald-500 to-teal-600",
    metrics: { bookings: "2K+", satisfaction: "98%" }
  },
  {
    id: 3,
    title: "Alkozee",
    category: "Sports E-commerce",
    description: "An online sports gear store offering a wide range of gear for athletes and fitness enthusiasts, built for product discovery and conversions.",
    tags: ["E-commerce", "Sports", "Mobile"],
    image: "/alkozee.png",
    color: "from-orange-500 to-red-600",
    metrics: { products: "5K+", growth: "340%" }
  },
  {
    id: 4,
    title: "Jakobson DK",
    category: "Sustainable Fashion",
    description: "An online store featuring sustainable organic clothing, crafted with eco-friendly materials and stylish design.",
    tags: ["Fashion", "Sustainable", "E-commerce"],
    image: "/jakobson.png",
    color: "from-green-500 to-emerald-600",
    metrics: { sales: "$2M+", impact: "Carbon Neutral" }
  },
  {
    id: 5,
    title: "FragraLush",
    category: "Luxury E-commerce",
    description: "A luxury fragrance platform for men and women, showcasing premium perfume collections.",
    tags: ["Luxury", "E-commerce", "Branding"],
    image: "/fragralush.webp",
    color: "from-purple-500 to-pink-600",
    metrics: { collections: "200+", retention: "85%" }
  },
  {
    id: 6,
    title: "Evelaser",
    category: "Tech Solutions",
    description: "A tech-focused brand dedicated to providing laser solutions tailored to client needs and industry demands.",
    tags: ["Tech", "B2B", "Solutions"],
    image: "/evelaser.webp",
    color: "from-cyan-500 to-blue-600",
    metrics: { clients: "150+", solutions: "25+" }
  },
  {
    id: 7,
    title: "Tint Genius USA",
    category: "Service Platform",
    description: "A service-oriented platform offering professional window tinting solutions for vehicles, homes, and businesses.",
    tags: ["Services", "Automotive", "Local"],
    image: "/tintGeniusUsa.webp",
    color: "from-slate-500 to-gray-600",
    metrics: { locations: "50+", jobs: "10K+" }
  },
  {
    id: 8,
    title: "Brandsslab",
    category: "Creative Agency",
    description: "A brand identity hub that focuses on crafting creative and resonant brand experiences for clients.",
    tags: ["Branding", "Creative", "Portfolio"],
    image: "/brandslab.webp",
    color: "from-rose-500 to-pink-600",
    metrics: { brands: "100+", awards: "12+" }
  },
  {
    id: 9,
    title: "Asracing",
    category: "Automotive Community",
    description: "A motorcycle workshop and racing events platform, blending workshop operations with engagement opportunities for riders.",
    tags: ["Automotive", "Community", "Events"],
    image: "/asracing.webp",
    color: "from-yellow-500 to-orange-600",
    metrics: { events: "50+", members: "3K+" }
  }
];

export default function ProjectsPage() {
  const [visibleProjects, setVisibleProjects] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const projectId = entry.target.getAttribute('data-project-id');
            if (projectId) {
              setVisibleProjects(prev => new Set([...prev, parseInt(projectId)]));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const projectElements = document.querySelectorAll('[data-project-id]');
    projectElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 bg-gradient-to-br from-gray-50 via-blue-50/50 to-indigo-50/30 overflow-hidden">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 right-1/4 w-96 h-96 bg-gradient-to-br from-sky-400/20 to-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-gradient-to-br from-purple-400/15 to-pink-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
            <div className="absolute inset-0 hero-grid opacity-[0.02]"></div>
            {/* Floating Orbs */}
            <div className="absolute top-20 left-20 w-4 h-4 bg-sky-400/40 rounded-full animate-bounce delay-300"></div>
            <div className="absolute top-40 right-32 w-3 h-3 bg-indigo-400/40 rounded-full animate-bounce delay-700"></div>
            <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-purple-400/40 rounded-full animate-bounce delay-1000"></div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full border border-white/50 shadow-lg mb-8">
              <div className="w-2 h-2 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-gray-800">Portfolio Showcase</span>
              <div className="flex items-center gap-1 ml-2">
                <span className="text-xs text-gray-600">9 Projects</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
              <span className="block mb-2">Digital Empires</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 animate-pulse">
                We've Conquered
              </span>
            </h1>
            
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-12 font-light">
              From startup dreams to market domination. Each project represents months of strategic planning, 
              cutting-edge development, and relentless optimization that turned visions into 
              <span className="font-semibold text-indigo-600">revenue-generating empires</span>.
            </p>

            {/* Project Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black text-gray-900 mb-2">$50M+</div>
                <div className="text-sm text-gray-600 font-medium">Revenue Generated</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black text-gray-900 mb-2">150+</div>
                <div className="text-sm text-gray-600 font-medium">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black text-gray-900 mb-2">98%</div>
                <div className="text-sm text-gray-600 font-medium">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black text-gray-900 mb-2">25+</div>
                <div className="text-sm text-gray-600 font-medium">Industries Served</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Sections */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;
              const isVisible = visibleProjects.has(project.id);
              
              return (
                <div 
                  key={project.id} 
                  data-project-id={project.id}
                  className={`grid lg:grid-cols-2 gap-16 items-center relative group ${
                    index !== 0 ? 'pt-24 border-t border-gray-200/60' : ''
                  } ${
                    isVisible ? 'animate-fade-in' : 'opacity-0'
                  }`}
                >
                  {/* Background Decoration */}
                  <div className="absolute inset-0 -z-10">
                    <div className={`absolute ${isEven ? 'right-0' : 'left-0'} top-1/2 transform -translate-y-1/2 w-1/3 h-full bg-gradient-to-${isEven ? 'l' : 'r'} ${project.color} opacity-[0.02] blur-3xl group-hover:opacity-[0.05] transition-opacity duration-1000`}></div>
                  </div>

                  {/* Project Number */}
                  <div className={`absolute -top-8 ${isEven ? 'left-0' : 'right-0'} text-8xl font-black text-gray-100 select-none`}>
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  {/* Image Section */}
                  <div className={`relative ${isEven ? 'lg:order-1' : 'lg:order-2'} group`}>
                    <div className="relative">
                      {/* Enhanced Image Container */}
                      <div className="relative transform hover:scale-105 transition-all duration-700 ease-out">
                        <Image 
                          src={project.image} 
                          alt={project.title}
                          height={600}
                          width={400}
                          className="w-full max-w-sm mx-auto h-auto object-contain drop-shadow-2xl hover:drop-shadow-3xl transition-all duration-500"
                        />
                        
                        {/* Glow Effect */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 -z-10`}></div>
                      </div>
                      
                      {/* Enhanced Floating Elements */}
                      <div className="absolute -top-6 -right-6 hidden lg:block">
                        <div className={`w-32 h-32 bg-gradient-to-br ${project.color} rounded-3xl opacity-10 blur-2xl animate-pulse`}></div>
                        <div className="absolute top-4 left-4 w-6 h-6 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                        </div>
                      </div>
                      
                      <div className="absolute -bottom-6 -left-6 hidden lg:block">
                        <div className="w-20 h-20 bg-gradient-to-br from-gray-200 to-gray-400 rounded-2xl opacity-20 blur-xl animate-pulse delay-500"></div>
                      </div>
                      
                      {/* Tech Stack Indicator */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        {project.tags.slice(0, 2).map((tag, tagIndex) => (
                          <div key={tagIndex} className="w-3 h-3 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 shadow-sm animate-bounce" style={{animationDelay: `${tagIndex * 200}ms`}}></div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Content Section */}
                  <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'} space-y-8`}>
                    {/* Project Header */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-full">
                          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
                          <span className="text-sm font-semibold text-emerald-700">Live & Thriving</span>
                        </div>
                        <span className={`text-sm font-medium px-3 py-1 rounded-full bg-gradient-to-r ${project.color} text-white`}>
                          {project.category}
                        </span>
                      </div>
                      
                      <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-sky-600 hover:to-indigo-600 transition-all duration-300 cursor-default">
                        {project.title}
                      </h2>
                      
                      <p className="text-xl text-gray-700 leading-relaxed font-light">
                        {project.description}
                      </p>
                    </div>

                    {/* Enhanced Tags */}
                    <div className="flex flex-wrap gap-3">
                      {project.tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex} 
                          className="group px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:border-gray-400 hover:shadow-md hover:scale-105 transition-all duration-200 cursor-default"
                          style={{animationDelay: `${tagIndex * 100}ms`}}
                        >
                          <span className="group-hover:text-indigo-600 transition-colors">{tag}</span>
                        </span>
                      ))}
                    </div>

                    {/* Enhanced Metrics */}
                    <div className="grid grid-cols-2 gap-8">
                      {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                        <div 
                          key={key} 
                          className="group text-center lg:text-left p-4 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
                          style={{animationDelay: `${metricIndex * 150}ms`}}
                        >
                          <div className="text-3xl font-black text-gray-900 group-hover:text-indigo-600 transition-colors mb-1">{value}</div>
                          <div className="text-sm text-gray-600 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                        </div>
                      ))}
                    </div>

                    {/* Enhanced Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <button className="group flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-sky-700 hover:to-indigo-700 hover:scale-105 hover:shadow-xl transition-all duration-300 shadow-lg">
                        <span>Explore Live Site</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </button>
                      <button className="group flex items-center justify-center gap-3 px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-400 hover:scale-105 hover:shadow-lg transition-all duration-300">
                        <span>View Case Study</span>
                        <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enhanced CTA Section */}
          <div className="relative mt-32 pt-20 border-t border-gray-200">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-50/50 to-indigo-50/30 rounded-3xl -mx-8 -mt-8 -mb-8"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md h-64 bg-gradient-to-r from-sky-400/10 to-indigo-400/10 rounded-full blur-3xl"></div>
            
            <div className="relative text-center space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-full mb-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold text-emerald-700">Ready to Dominate Your Market?</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
                  Your Empire
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-indigo-600">
                    Starts Here
                  </span>
                </h2>
                
                <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-light">
                  Join the entrepreneurs who transformed their vision into market-dominating platforms. 
                  <span className="font-semibold text-indigo-600">Let's build something extraordinary together.</span>
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <a href="/contact" className="group min-w-[200px] px-8 py-4 bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-xl font-bold text-lg hover:from-sky-700 hover:to-indigo-700 hover:scale-105 hover:shadow-2xl transition-all duration-300 shadow-lg text-center no-underline">
                  <span className="flex items-center justify-center gap-3">
                    Start Your Project
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </a>
                <button className="group min-w-[180px] px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-semibold text-lg hover:bg-gray-50 hover:border-gray-400 hover:scale-105 hover:shadow-lg transition-all duration-300">
                  <span className="flex items-center justify-center gap-3">
                    View All Case Studies
                    <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </span>
                </button>
              </div>
              
              {/* Trust Indicators */}
              <div className="pt-8">
                <p className="text-sm text-gray-500 mb-4">Trusted by industry leaders</p>
                <div className="flex justify-center items-center gap-8 opacity-60">
                  <div className="text-xs font-bold text-gray-400 tracking-wider">SERIES A</div>
                  <div className="text-xs font-bold text-gray-400 tracking-wider">SERIES B</div>
                  <div className="text-xs font-bold text-gray-400 tracking-wider">ENTERPRISE</div>
                  <div className="text-xs font-bold text-gray-400 tracking-wider">STARTUP</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}