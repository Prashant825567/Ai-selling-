import { useState } from 'react';

const JarvisPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('basic');

  const features = [
    { icon: '💬', title: 'Human-like Conversations', description: 'Natural, flowing dialogue that feels genuinely human' },
    { icon: '🏠', title: 'Daily Life Automation', description: 'Automate routine tasks and streamline your day' },
    { icon: '🎮', title: 'Entertainment Control', description: 'Control your media and entertainment with voice commands' },
    { icon: '⏰', title: 'Smart Reminders', description: 'Never miss important events with intelligent reminders' },
    { icon: '📰', title: 'News & Information', description: 'Stay updated with personalized news and information' },
    { icon: '✨', title: 'Personalized Responses', description: 'Responses tailored to your preferences and style' },
  ];

  const plans = [
    { id: 'basic', name: 'Basic', price: '₹999', period: 'month', features: ['Human-like Conversations', 'Smart Reminders', 'News Updates'] },
    { id: 'pro', name: 'Pro', price: '₹1,999', period: 'month', features: ['All Basic Features', 'Daily Life Automation', 'Entertainment Control', 'Priority Support'] },
    { id: 'lifetime', name: 'Lifetime', price: '₹9,999', period: 'one-time', features: ['All Pro Features', 'Lifetime Updates', 'Premium Support', 'Early Access'] },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-8xl mb-8">🤖</div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Jarvis AI
          </h1>
          <p className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
            Your Everyday AI Companion
          </p>
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Perfect for everyday users who want a personal AI companion. Experience human-like conversations, daily automation, and intelligent assistance at your fingertips.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#pricing"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300"
            >
              Get Started
            </a>
            <a
              href="#features"
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need in a personal AI assistant
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:border-blue-500/50"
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
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-400">
              Select the perfect plan for your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white/5 backdrop-blur-xl border rounded-2xl p-8 transition-all duration-300 ${
                  selectedPlan === plan.id
                    ? 'border-blue-500 shadow-2xl shadow-blue-500/20 scale-105'
                    : 'border-white/10 hover:border-blue-500/50'
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-400">/{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    selectedPlan === plan.id
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:shadow-xl hover:shadow-blue-500/50'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300">
              Purchase Now
            </button>
          </div>
        </div>
      </section>

      {/* Platform Info */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-500/20 border border-blue-500/50 rounded-full mb-8">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/>
            </svg>
            <span className="font-semibold">Windows Compatible</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Optimized for Windows
          </h2>
          <p className="text-xl text-gray-400">
            Jarvis AI is specifically designed and optimized for Windows, providing seamless integration with your desktop environment.
          </p>
        </div>
      </section>
    </div>
  );
};

export default JarvisPage;
