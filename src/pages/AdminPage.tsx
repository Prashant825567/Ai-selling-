import { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: string;
  sales: number;
}

const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [products, setProducts] = useState<Product[]>([
    { id: 'jarvis', name: 'Jarvis AI', price: '₹1,999', sales: 0 },
    { id: 'iris', name: 'IRIS AI', price: '₹9,999', sales: 0 },
    { id: 'mj', name: 'MJ AI', price: '₹2,999', sales: 0 },
    { id: 'zara', name: 'Zara AI', price: '₹1,999', sales: 0 },
  ]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('aiProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }

    const authStatus = sessionStorage.getItem('adminAuth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Save to localStorage when products change
  useEffect(() => {
    localStorage.setItem('aiProducts', JSON.stringify(products));
  }, [products]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'Prashant' && password === 'Prashant') {
      setIsAuthenticated(true);
      sessionStorage.setItem('adminAuth', 'true');
      setError('');
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('adminAuth');
    setUsername('');
    setPassword('');
  };

  const updatePrice = (id: string, newPrice: string) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, price: newPrice } : p
    ));
  };

  const updateSales = (id: string, newSales: number) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, sales: newSales } : p
    ));
  };

  const incrementSales = (id: string) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, sales: p.sales + 1 } : p
    ));
  };

  const totalSales = products.reduce((sum, p) => sum + p.sales, 0);
  const totalRevenue = products.reduce((sum, p) => {
    const price = parseInt(p.price.replace(/[^0-9]/g, ''));
    return sum + (price * p.sales);
  }, 0);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-md w-full">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold mb-2">Admin Login</h1>
              <p className="text-gray-400">Access the admin dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Enter username"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Enter password"
                  required
                />
              </div>

              {error && (
                <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300"
              >
                Login
              </button>
            </form>

            <p className="text-center text-sm text-gray-400 mt-6">
              Default credentials: Prashant / Prashant
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-gray-400">Manage AI products and track sales</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/50 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-400">Total Products</h3>
              <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <p className="text-4xl font-bold">{products.length}</p>
          </div>

          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/50 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-400">Total Sales</h3>
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="text-4xl font-bold">{totalSales}</p>
          </div>

          <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-400">Total Revenue</h3>
              <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-4xl font-bold">₹{totalRevenue.toLocaleString()}</p>
          </div>
        </div>

        {/* Products Management */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-2xl font-bold">Product Management</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Product</th>
                  <th className="px-6 py-4 text-left font-semibold">Price</th>
                  <th className="px-6 py-4 text-left font-semibold">Sales</th>
                  <th className="px-6 py-4 text-left font-semibold">Revenue</th>
                  <th className="px-6 py-4 text-left font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const price = parseInt(product.price.replace(/[^0-9]/g, ''));
                  const revenue = price * product.sales;
                  
                  return (
                    <tr key={product.id} className="border-t border-white/10 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold">{product.name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="text"
                          value={product.price}
                          onChange={(e) => updatePrice(product.id, e.target.value)}
                          className="px-3 py-1 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-purple-500 w-32"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="number"
                          value={product.sales}
                          onChange={(e) => updateSales(product.id, parseInt(e.target.value) || 0)}
                          className="px-3 py-1 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-purple-500 w-24"
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-green-400">
                        ₹{revenue.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => incrementSales(product.id)}
                          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-sm font-semibold hover:shadow-lg transition-all"
                        >
                          Add Sale
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Integration Note */}
        <div className="mt-8 bg-yellow-500/10 border border-yellow-500/50 rounded-2xl p-6">
          <div className="flex items-start">
            <svg className="w-6 h-6 text-yellow-400 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 className="font-semibold mb-2">Payment Integration</h3>
              <p className="text-sm text-gray-400">
                Razorpay payment gateway integration can be added later. Current prices and sales can be managed from this panel.
                Contact developer to integrate Razorpay payment processing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
