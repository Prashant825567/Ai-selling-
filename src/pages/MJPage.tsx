import { useState } from 'react';

const MJPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro');

  const features = [
    { icon: '🌍', title: 'Multilingual Support', description: 'Communicate in English, Arabic, French, and more languages naturally' },
    { icon: '🎤', title: 'Advanced Voice Recognition', description: 'State-of-the-art speech recognition with Web Speech API' },
    { icon: '🗣️', title: 'Natural Speech Synthesis', description: 'Human-like voice responses that sound natural and engaging' },
    { icon: '🤖', title: 'AI-Powered Intelligence', description: 'Powered by Google Gemini 2.0 Flash for smart conversations' },
    { icon: '📱', title: 'Progressive Web App', description: 'Works offline and provides app-like experience on any device' },
    { icon: '🌐', title: 'Network Awareness', description: 'Adapts to your connection quality for optimal performance' },
    { icon: '⚡', title: 'Real-time Streaming', description: 'Instant responses with Server-Sent Events (SSE)' },
    { icon: '🎨', title: '3D Visualization', description: 'Beautiful Three.js powered 3D interface with custom shaders' },
    { icon: '🔧', title: 'Browser Automation', description: 'Control websites, perform searches, and manage browser tasks' },
    { icon: '💻', title: 'System Control', description: 'Manage system settings and applications with voice commands' },
    { icon: '📊', title: 'Task Management', description: 'Organize tasks and manage your workflow efficiently' },
    { icon: '🎯', title: '95% Accuracy', description: 'Proven 95% success rate in command recognition and execution' },
  ];

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '₹1,499',
      period: 'month',
      features: ['Voice Commands', 'Multilingual Support', 'Basic Automation', 'Standard Support']
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '₹2,999',
      period: 'month',
      features: ['All Basic Features', 'Advanced AI', '3D Visualization', 'Browser Control', 'Priority Support'],
      popular: true
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      price: '₹14,999',
      period: 'one-time',
      features: ['All Pro Features', 'Lifetime Updates', 'Premium Support', 'Early Access', 'Custom Integration']
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-8xl mb-8">🎤</div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
            MJ AI
          </h1>
          <p className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
            Advanced Voice Assistant
          </p>
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            A modern, multilingual AI voice assistant that brings natural conversation to your browser. Experience seamless interaction with cutting-edge voice technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#pricing"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-orange-500/50 transition-all duration-300"
            >
              Get Started
            </a>
            <a
              href="#features"
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              View Features
            </a>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powered by Modern Technology
            </h2>
            <p className="text-xl text-gray-400">
              Built with cutting-edge tools and frameworks
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hover:border-orange-500/50 transition-all">
              <div className="text-3xl mb-2">⚛️</div>
              <h4 className="font-semibold mb-1">React 18.3</h4>
              <p className="text-sm text-gray-400">Frontend</p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hover:border-orange-500/50 transition-all">
              <div className="text-3xl mb-2">🎨</div>
              <h4 className="font-semibold mb-1">Tailwind CSS</h4>
              <p className="text-sm text-gray-400">Styling</p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hover:border-orange-500/50 transition-all">
              <div className="text-3xl mb-2">🧠</div>
              <h4 className="font-semibold mb-1">Gemini 2.0</h4>
              <p className="text-sm text-gray-400">AI Engine</p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hover:border-orange-500/50 transition-all">
              <div className="text-3xl mb-2">🎭</div>
              <h4 className="font-semibold mb-1">Three.js</h4>
              <p className="text-sm text-gray-400">3D Graphics</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Comprehensive Features
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need in a voice assistant
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:border-orange-500/50"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-400">
              Flexible pricing for every user
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white/5 backdrop-blur-xl border rounded-2xl p-8 transition-all duration-300 ${
                  plan.popular
                    ? 'border-orange-500 shadow-2xl shadow-orange-500/20 scale-105'
                    : 'border-white/10 hover:border-orange-500/50'
                } ${selectedPlan === plan.id ? 'ring-2 ring-orange-500' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-sm font-semibold">
                      Recommended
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
                      <svg className="w-5 h-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:shadow-xl hover:shadow-orange-500/50'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-12 py-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-orange-500/50 transition-all duration-300">
              Purchase Now
            </button>
          </div>
        </div>
      </section>

      {/* Platform Info */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-orange-500/20 border border-orange-500/50 rounded-full mb-8">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/>
            </svg>
            <span className="font-semibold">Windows Platform</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Optimized for Performance
          </h2>
          <p className="text-xl text-gray-400">
            MJ AI is built to run seamlessly on Windows, providing the best voice assistant experience with minimal resource usage.
          </p>
        </div>
      </section>
    </div>
  );
};

export default MJPage;
