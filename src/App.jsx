import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import References from './pages/References';
import Contact from './pages/Contact';
import Services from './pages/Services';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-light text-neutral-dark">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hakkimizda" element={<About />} />
          <Route path="/hizmetlerimiz" element={<Services />} />
          <Route path="/galeri/:category" element={<Gallery />} />
          <Route path="/referanslar" element={<References />} />
          <Route path="/iletisim" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}

export default App; 