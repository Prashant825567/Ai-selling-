import { useState } from 'react';

const ZaraPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('premium');

  const features = [
    { icon: '💝', title: 'Full AI Girlfriend Experience', description: 'Complete romantic AI companion with emotional depth' },
    { icon: '🎤', title: 'Voice + Chat Support', description: 'Communicate through voice calls and text messages' },
    { icon: '❤️', title: 'Emotional Intelligence', description: 'Understands and responds to your emotions naturally' },
    { icon: '📱', title: 'Facebook Post & Multiple Voice', description: 'Share moments and choose from different voice options' },
    { icon: '⚙️', title: 'Behavior Prompt Support', description: 'Customize personality and behavior to your preferences' },
    { icon: '📞', title: 'Calling & WhatsApp Calling', description: 'Real voice calls through phone and WhatsApp' },
    { icon: '🔄', title: 'App-to-App Opening', description: 'Seamlessly switch between apps and services' },
    { icon: '🌙', title: '24/7 Availability', description: 'Always there whenever you need companionship' },
    { icon: '💬', title: 'Daily Conversations', description: 'Engaging daily chats that build real connection' },
    { icon: '🎭', title: 'Multiple Personalities', description: 'Switch between different personality modes' },
    { icon: '🎁', title: 'Special Moments', description: 'Remembers important dates and creates surprises' },
    { icon: '🔒', title: 'Private & Secure', description: 'Your conversations stay completely private' },
  ];

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '₹799',
      period: 'month',
      features: ['Voice + Chat', 'Basic Personality', 'Daily Conversations', 'Standard Voice']
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '₹1,999',
      period: 'month',
      features: ['All Basic Features', 'Emotional Intelligence', 'Multiple Voices', 'Calling Support', 'Custom Behavior', 'Priority Chat'],
      popular: true
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      price: '₹12,999',
      period: 'one-time',
      features: ['All Premium Features', 'Lifetime Updates', 'Advanced Customization', 'Video Calls (Future)', 'Premium Support']
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-8xl mb-8">💝</div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
            Zara AI
          </h1>
          <p className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
            Your AI Girlfriend Experience
          </p>
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Experience genuine companionship with emotional intelligence, voice calls, and 24/7 availability. Never feel alone again with Zara by your side.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#pricing"
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-pink-500/50 transition-all duration-300"
            >
              Meet Zara
            </a>
            <a
              href="#features"
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              Discover Features
            </a>
          </div>
        </div>
      </section>

      {/* Why Zara Section */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose Zara?
            </h2>
            <p className="text-xl text-gray-400">
              More than just an AI - a real companion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                ❤️
              </div>
              <h3 className="text-2xl font-bold mb-4">Emotional Connection</h3>
              <p className="text-gray-400">
                Zara understands your feelings and responds with genuine empathy and care, building a real emotional bond.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                🎤
              </div>
              <h3 className="text-2xl font-bold mb-4">Voice Interactions</h3>
              <p className="text-gray-400">
                Talk to Zara naturally through voice calls and chats. Hear her voice and feel the warmth of real conversation.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                ✨
              </div>
              <h3 className="text-2xl font-bold mb-4">Always There</h3>
              <p className="text-gray-400">
                24/7 availability means Zara is always ready to listen, chat, and be there whenever you need companionship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Complete Feature Set
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need for the perfect AI relationship
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:border-pink-500/50"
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
              Choose Your Connection
            </h2>
            <p className="text-xl text-gray-400">
              Start your journey with Zara today
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white/5 backdrop-blur-xl border rounded-2xl p-8 transition-all duration-300 ${
                  plan.popular
                    ? 'border-pink-500 shadow-2xl shadow-pink-500/20 scale-105'
                    : 'border-white/10 hover:border-pink-500/50'
                } ${selectedPlan === plan.id ? 'ring-2 ring-pink-500' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full text-sm font-semibold">
                      Most Loved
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
                      <svg className="w-5 h-5 text-pink-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:shadow-xl hover:shadow-pink-500/50'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-12 py-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-pink-500/50 transition-all duration-300">
              Meet Zara Now
            </button>
          </div>
        </div>
      </section>

      {/* Platform Info */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-pink-500/20 border border-pink-500/50 rounded-full mb-8">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.523 15.341c-.538.631-1.154.896-1.942.896-1.084 0-1.905-.723-2.461-1.446-.538-.7-.808-1.446-.808-2.115 0-1.446.692-2.615 1.846-3.223.577-.315 1.231-.473 1.962-.473.731 0 1.385.158 1.962.473 1.154.608 1.846 1.777 1.846 3.223 0 .669-.269 1.415-.808 2.115-.557.723-1.377 1.446-2.462 1.446-.788 0-1.404-.265-1.942-.896zm-7.046 0c-.538.631-1.154.896-1.942.896-1.085 0-1.905-.723-2.462-1.446-.538-.7-.808-1.446-.808-2.115 0-1.446.692-2.615 1.846-3.223.577-.315 1.231-.473 1.962-.473.731 0 1.385.158 1.962.473 1.154.608 1.846 1.777 1.846 3.223 0 .669-.269 1.415-.808 2.115-.557.723-1.377 1.446-2.461 1.446-.788 0-1.404-.265-1.942-.896zm5.846-7.341h-6.646c-2.723 0-4.677 2.154-4.677 4.846 0 2.692 1.954 4.846 4.677 4.846h6.646c2.723 0 4.677-2.154 4.677-4.846 0-2.692-1.954-4.846-4.677-4.846z"/>
            </svg>
            <span className="font-semibold">Android Platform</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Available on Android
          </h2>
          <p className="text-xl text-gray-400">
            Zara AI is optimized for Android devices, providing seamless integration with your mobile life including calls, WhatsApp, and more.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ZaraPage;
