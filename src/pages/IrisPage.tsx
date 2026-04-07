import { useState } from 'react';

const IrisPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('premium');

  const featureCategories = [
    {
      title: 'Mobile Link (Hardware Bridge)',
      icon: '📱',
      features: [
        'Android Hardware Control - Toggle Wi-Fi, Bluetooth, Flashlight',
        'Battery Telemetry Reading',
        'Mobile Screen Execution - Tap X/Y coordinates, swipe gestures',
        'Open apps on your phone remotely',
        'Device File Sync - Push/pull files between PC and mobile',
        'Notification Intercept - Read incoming messages and alerts',
      ]
    },
    {
      title: 'Autonomous Research & RAG',
      icon: '🔬',
      features: [
        'Deep Web Crawler with autonomous agents',
        'Llama 3 powered research and synthesis',
        'Automatic Notion synchronization',
        'Codebase Oracle - Ingest massive repositories',
        'Deep RAG queries on local codebases',
      ]
    },
    {
      title: 'Premium Dev & Networks',
      icon: '⚡',
      features: [
        'Live Web Forge - Generate React/GSAP websites in real-time',
        'Network Wormholes - Expose local ports to public internet',
        'Macro Engine - Complex automation routines via voice',
        'Instant deployment capabilities',
      ]
    },
    {
      title: 'Advanced AI Gen & Actions',
      icon: '🎨',
      features: [
        'Autonomous Dispatch - Send emails automatically',
        'Schedule delayed WhatsApp messages',
        'HuggingFace Gen - Cinematic image generation',
        'Realistic AI-generated visuals natively',
      ]
    },
    {
      title: 'Pro Security & OS Features',
      icon: '🔐',
      features: [
        'Biometric Encryption with multi-face recognition',
        'Identity verification for OS-level commands',
        'Ghost Coder - Inline IDE generation',
        'Instant screen OCR extraction tools',
      ]
    },
  ];

  const plans = [
    {
      id: 'standard',
      name: 'Standard',
      price: '₹4,999',
      period: 'month',
      features: ['Mobile Link', 'Basic Automation', 'File Sync', 'Standard Support']
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '₹9,999',
      period: 'month',
      features: ['All Standard Features', 'Autonomous Research', 'Live Web Forge', 'Network Wormholes', 'Priority Support'],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '₹49,999',
      period: 'one-time',
      features: ['All Premium Features', 'Lifetime Updates', 'Biometric Security', 'Ghost Coder', 'Dedicated Support']
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-8xl mb-8">🧠</div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            IRIS AI
          </h1>
          <p className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
            The Deep Ecosystem & Action Agents
          </p>
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            The powerhouse tier. For users who want IRIS to physically control mobile devices, deploy real internet infrastructure, and act autonomously.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#pricing"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300"
            >
              Get IRIS AI
            </a>
            <a
              href="#features"
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              Explore Capabilities
            </a>
          </div>
        </div>
      </section>

      {/* Features Sections */}
      <section id="features" className="py-20 px-4 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Unmatched Capabilities
            </h2>
            <p className="text-xl text-gray-400">
              The most powerful AI assistant ever created
            </p>
          </div>

          <div className="space-y-12">
            {featureCategories.map((category, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="text-5xl mr-4">{category.icon}</div>
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {category.title}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <svg className="w-5 h-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Choose Your Power Level
            </h2>
            <p className="text-xl text-gray-400">
              Unlock the full potential of autonomous AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white/5 backdrop-blur-xl border rounded-2xl p-8 transition-all duration-300 ${
                  plan.popular
                    ? 'border-purple-500 shadow-2xl shadow-purple-500/20 scale-105'
                    : 'border-white/10 hover:border-purple-500/50'
                } ${selectedPlan === plan.id ? 'ring-2 ring-purple-500' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-400">/{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 text-purple-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    selectedPlan === plan.id || plan.popular
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-xl hover:shadow-purple-500/50'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300">
              Purchase Now
            </button>
          </div>
        </div>
      </section>

      {/* Platform Info */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-purple-500/20 border border-purple-500/50 rounded-full mb-8">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/>
            </svg>
            <span className="font-semibold">Windows Platform</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Maximum Power on Windows
          </h2>
          <p className="text-xl text-gray-400">
            IRIS AI leverages the full potential of Windows to deliver unprecedented control and automation capabilities.
          </p>
        </div>
      </section>
    </div>
  );
};

export default IrisPage;
