'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface FormData {
  // Step 1: Basic Info
  name: string;
  email: string;
  company: string;
  phone: string;
  
  // Step 2: Project Details
  projectType: string;
  budget: string;
  timeline: string;
  
  // Step 3: Requirements
  description: string;
  features: string[];
  additionalNotes: string;
}

const initialFormData: FormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
  projectType: '',
  budget: '',
  timeline: '',
  description: '',
  features: [],
  additionalNotes: ''
};

export default function Contact() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isAnimating, setIsAnimating] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalSteps = 4;

  const projectTypes = [
    'Web Development',
    'Mobile App Development',
    'E-commerce Platform',
    'Custom Software',
    'UI/UX Design',
    'Digital Marketing',
    'Other'
  ];

  const budgetRanges = [
    'Under $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    'Over $100,000'
  ];

  const timelines = [
    'Less than 1 month',
    '1-3 months',
    '3-6 months',
    '6-12 months',
    'More than 12 months'
  ];

  const commonFeatures = [
    'Responsive Design',
    'User Authentication',
    'Payment Integration',
    'Admin Dashboard',
    'Analytics Integration',
    'SEO Optimization',
    'Third-party Integrations',
    'Mobile App Companion'
  ];

  const updateFormData = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.company.trim()) newErrors.company = 'Company is required';
        break;
      case 2:
        if (!formData.projectType) newErrors.projectType = 'Project type is required';
        if (!formData.budget) newErrors.budget = 'Budget range is required';
        if (!formData.timeline) newErrors.timeline = 'Timeline is required';
        break;
      case 3:
        if (!formData.description.trim()) newErrors.description = 'Project description is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(prev => Math.min(prev + 1, totalSteps));
        setIsAnimating(false);
      }, 300);
    }
  };

  const prevStep = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(prev => Math.max(prev - 1, 1));
      setIsAnimating(false);
    }, 300);
  };

  const handleSubmit = async () => {
    if (validateStep(3)) {
      // Here you would normally send the form data to your backend
      console.log('Form submitted:', formData);
      setCurrentStep(4); // Show success step
      
      // You could integrate with services like:
      // - EmailJS for client-side email sending
      // - Your own API endpoint
      // - Third-party form services like Formspree
    }
  };

  const toggleFeature = (feature: string) => {
    const currentFeatures = formData.features;
    const updatedFeatures = currentFeatures.includes(feature)
      ? currentFeatures.filter(f => f !== feature)
      : [...currentFeatures, feature];
    updateFormData('features', updatedFeatures);
  };

  const renderProgressBar = () => (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-600">Step {currentStep} of {totalSteps}</span>
        <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-sky-500 to-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        ></div>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className={`space-y-6 transition-all duration-300 ${isAnimating ? 'opacity-0 transform translate-x-4' : 'opacity-100 transform translate-x-0'}`}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Let's Get to Know You</h2>
        <p className="text-gray-600">Tell us about yourself and your company</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => updateFormData('name', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="John Doe"
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => updateFormData('email', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="john@company.com"
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company Name *
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => updateFormData('company', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors ${
              errors.company ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Your Company Inc."
          />
          {errors.company && <p className="mt-1 text-sm text-red-600">{errors.company}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => updateFormData('phone', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors"
            placeholder="+1 (555) 123-4567"
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className={`space-y-6 transition-all duration-300 ${isAnimating ? 'opacity-0 transform translate-x-4' : 'opacity-100 transform translate-x-0'}`}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Details</h2>
        <p className="text-gray-600">Help us understand your project requirements</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Project Type *
        </label>
        <div className="grid md:grid-cols-2 gap-3">
          {projectTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => updateFormData('projectType', type)}
              className={`p-4 text-left border rounded-lg transition-all duration-200 hover:shadow-md ${
                formData.projectType === type
                  ? 'border-sky-500 bg-sky-50 text-sky-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="font-medium">{type}</div>
            </button>
          ))}
        </div>
        {errors.projectType && <p className="mt-2 text-sm text-red-600">{errors.projectType}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Budget Range *
        </label>
        <div className="grid md:grid-cols-2 gap-3">
          {budgetRanges.map((budget) => (
            <button
              key={budget}
              type="button"
              onClick={() => updateFormData('budget', budget)}
              className={`p-4 text-left border rounded-lg transition-all duration-200 hover:shadow-md ${
                formData.budget === budget
                  ? 'border-sky-500 bg-sky-50 text-sky-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="font-medium">{budget}</div>
            </button>
          ))}
        </div>
        {errors.budget && <p className="mt-2 text-sm text-red-600">{errors.budget}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Project Timeline *
        </label>
        <div className="grid md:grid-cols-2 gap-3">
          {timelines.map((timeline) => (
            <button
              key={timeline}
              type="button"
              onClick={() => updateFormData('timeline', timeline)}
              className={`p-4 text-left border rounded-lg transition-all duration-200 hover:shadow-md ${
                formData.timeline === timeline
                  ? 'border-sky-500 bg-sky-50 text-sky-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="font-medium">{timeline}</div>
            </button>
          ))}
        </div>
        {errors.timeline && <p className="mt-2 text-sm text-red-600">{errors.timeline}</p>}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className={`space-y-6 transition-all duration-300 ${isAnimating ? 'opacity-0 transform translate-x-4' : 'opacity-100 transform translate-x-0'}`}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Requirements</h2>
        <p className="text-gray-600">Describe your vision and specific needs</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Project Description *
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => updateFormData('description', e.target.value)}
          rows={4}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors ${
            errors.description ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Tell us about your project goals, target audience, and key objectives..."
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Desired Features (Optional)
        </label>
        <div className="grid md:grid-cols-2 gap-3">
          {commonFeatures.map((feature) => (
            <button
              key={feature}
              type="button"
              onClick={() => toggleFeature(feature)}
              className={`p-3 text-left border rounded-lg transition-all duration-200 hover:shadow-sm ${
                formData.features.includes(feature)
                  ? 'border-sky-500 bg-sky-50 text-sky-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-4 h-4 border-2 rounded mr-3 transition-colors ${
                  formData.features.includes(feature)
                    ? 'bg-sky-500 border-sky-500'
                    : 'border-gray-300'
                }`}>
                  {formData.features.includes(feature) && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-sm font-medium">{feature}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Additional Notes
        </label>
        <textarea
          value={formData.additionalNotes}
          onChange={(e) => updateFormData('additionalNotes', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors"
          placeholder="Any specific requirements, technical constraints, or questions you'd like to discuss..."
        />
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="text-center py-8">
      <div className="mb-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Thank You!</h2>
        <p className="text-lg text-gray-600 mb-6">Your project inquiry has been submitted successfully.</p>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left max-w-2xl mx-auto">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">What happens next?</h3>
        <div className="space-y-3">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-sky-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-sky-600 font-semibold text-sm">1</span>
            </div>
            <div>
              <p className="text-gray-800 font-medium">Initial Review</p>
              <p className="text-gray-600 text-sm">Our team will review your requirements within 2 hours</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-sky-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-sky-600 font-semibold text-sm">2</span>
            </div>
            <div>
              <p className="text-gray-800 font-medium">Discovery Call</p>
              <p className="text-gray-600 text-sm">We'll schedule a call to discuss your project in detail</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-sky-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-sky-600 font-semibold text-sm">3</span>
            </div>
            <div>
              <p className="text-gray-800 font-medium">Proposal</p>
              <p className="text-gray-600 text-sm">Receive a detailed proposal within 24-48 hours</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => {
            setCurrentStep(1);
            setFormData(initialFormData);
            setErrors({});
          }}
          className="px-6 py-3 border border-sky-600 text-sky-600 rounded-lg hover:bg-sky-50 transition-colors"
        >
          Submit Another Project
        </button>
        <button
          onClick={() => window.location.href = '/projects'}
          className="px-6 py-3 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors"
        >
          View Our Work
        </button>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-sky-200 rounded-full -translate-x-48 -translate-y-48"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200 rounded-full translate-x-48 translate-y-48"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            {/* Pre-heading badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-md border border-gray-200 mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">Ready to Start Your Project?</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Turn Your Vision Into
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 animate-pulse"> 
                Digital Reality
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8 font-light">
              Partner with industry experts who've delivered 
              <span className="font-semibold text-sky-600">100+ successful projects</span> 
              and generated millions in revenue for clients worldwide.
            </p>
            
            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 mb-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Free Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">24-48hr Response</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="font-medium">100% Success Rate</span>
              </div>
            </div>
            
            {/* Scroll indicator */}
            <div className="animate-bounce">
              <svg className="w-6 h-6 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12">
            {currentStep < 4 && renderProgressBar()}
            
            <form onSubmit={(e) => e.preventDefault()}>
              {renderStepContent()}
              
              {currentStep < 4 && (
                <div className="flex justify-between mt-8 pt-8 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className={`px-6 py-3 border rounded-lg transition-colors ${
                      currentStep === 1
                        ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Previous
                  </button>
                  
                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-8 py-3 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors font-medium"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="px-8 py-3 bg-gradient-to-r from-sky-600 to-blue-600 text-white rounded-lg hover:from-sky-700 hover:to-blue-700 transition-all duration-200 font-medium shadow-lg"
                    >
                      Submit Project
                    </button>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}