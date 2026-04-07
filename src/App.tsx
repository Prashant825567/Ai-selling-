import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import JarvisPage from './pages/JarvisPage';
import IrisPage from './pages/IrisPage';
import MJPage from './pages/MJPage';
import ZaraPage from './pages/ZaraPage';
import AdminPage from './pages/AdminPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <div className="quantum-bg">
          <div className="mesh-gradient"></div>
          <div className="noise-overlay"></div>
        </div>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jarvis" element={<JarvisPage />} />
          <Route path="/iris" element={<IrisPage />} />
          <Route path="/mj" element={<MJPage />} />
          <Route path="/zara" element={<ZaraPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
