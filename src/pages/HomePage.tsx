import { Link } from 'react-router-dom';

const HomePage = () => {
  const aiProducts = [
    {
      name: 'Jarvis AI',
      tagline: 'Your Everyday AI Companion',
      description: 'Perfect for everyday users who want a personal AI companion with human-like conversations.',
      path: '/jarvis',
      gradient: 'from-blue-500 to-cyan-500',
      icon: '🤖',
      platform: 'Windows'
    },
    {
      name: 'IRIS AI',
      tagline: 'The Ultimate Powerhouse',
      description: 'Deep ecosystem with action agents. Control devices, deploy infrastructure, act autonomously.',
      path: '/iris',
      gradient: 'from-purple-500 to-pink-500',
      icon: '🧠',
      platform: 'Windows'
    },
    {
      name: 'MJ AI',
      tagline: 'Advanced Voice Assistant',
      description: 'Modern multilingual AI voice assistant with natural conversations and smart automation.',
      path: '/mj',
      gradient: 'from-orange-500 to-red-500',
      icon: '🎤',
      platform: 'Windows'
    },
    {
      name: 'Zara AI',
      tagline: 'Your AI Girlfriend',
      description: 'Full AI girlfriend experience with emotional intelligence, voice chat, and 24/7 availability.',
      path: '/zara',
      gradient: 'from-pink-500 to-rose-500',
      icon: '💝',
      platform: 'Android'
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8 inline-block">
            <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm">
              🚀 Welcome to the Future of AI
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent leading-tight">
            Premium AI Assistants
            <br />
            For Every Need
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Choose from our collection of advanced AI companions designed to enhance your productivity, entertainment, and daily life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#products"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300"
            >
              Explore AI Products
            </a>
            <a
              href="#features"
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our AI Collection
            </h2>
            <p className="text-xl text-gray-400">
              Choose the perfect AI assistant for your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aiProducts.map((product) => (
              <Link
                key={product.path}
                to={product.path}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:border-white/20 hover:shadow-2xl overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${product.gradient} opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-6xl mb-4">{product.icon}</div>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-semibold">
                      {product.platform}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-2">{product.name}</h3>
                  <p className={`text-lg font-semibold mb-4 bg-gradient-to-r ${product.gradient} bg-clip-text text-transparent`}>
                    {product.tagline}
                  </p>
                  <p className="text-gray-400 mb-6">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center text-purple-400 font-semibold group-hover:translate-x-2 transition-transform">
                    Learn More
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-400">
              Premium AI technology at your fingertips
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
              <p className="text-gray-400">Instant responses and real-time processing</p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
              <p className="text-gray-400">Your data is encrypted and protected</p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
              <p className="text-gray-400">Always here when you need assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Choose your perfect AI companion today and experience the future
          </p>
          <a
            href="#products"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300"
          >
            Explore All Products
          </a>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
