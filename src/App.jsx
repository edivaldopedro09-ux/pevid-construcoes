import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

// Importação das Páginas
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import ServicosPage from './pages/ServicosPage';
import PortfolioPage from './pages/PortfolioPage';
import ContatoPage from './pages/ContatoPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-pevid-bg text-pevid-navy font-sans pt-20 flex flex-col justify-between relative">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/servicos" element={<ServicosPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/contato" element={<ContatoPage />} />
          </Routes>
        </main>

        <WhatsAppButton />
        <Footer />
      </div>
    </Router>
  );
}

export default App;