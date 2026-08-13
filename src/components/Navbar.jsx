import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import logo from '../assets/logo.jpg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Função para destacar a página onde o usuário está atualmente
  const isActive = (path) => location.pathname === path ? "text-pevid-yellow font-bold" : "text-white hover:text-pevid-yellow";

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-pevid-navy/95 backdrop-blur-md border-b border-pevid-yellow/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Link para Home */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src={logo} 
              alt="Pevid Construção Logo" 
              className="h-12 w-auto rounded-md object-contain bg-pevid-bg p-1"
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wider text-white">
                PEVID <span className="text-pevid-yellow">CONSTRUÇÃO</span>
              </span>
              <span className="text-[10px] text-gray-300 tracking-tight hidden sm:block">
                Construímos sonhos, realizamos futuros
              </span>
            </div>
          </Link>

          {/* Links para Desktop */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-wider">
            <Link to="/" className={`transition-colors ${isActive('/')}`}>Início</Link>
            <Link to="/sobre" className={`transition-colors ${isActive('/sobre')}`}>Sobre Nós</Link>
            <Link to="/servicos" className={`transition-colors ${isActive('/servicos')}`}>Serviços</Link>
            <Link to="/portfolio" className={`transition-colors ${isActive('/portfolio')}`}>Portfólio</Link>
            <Link to="/contato" className={`transition-colors ${isActive('/contato')}`}>Contato</Link>
          </div>

          {/* Botão de Contato */}
          <div className="hidden md:block">
            <Link 
              to="/contato" 
              className="flex items-center gap-2 bg-pevid-yellow text-pevid-navy font-bold px-5 py-2.5 rounded-md hover:bg-yellow-400 transition-all text-sm"
            >
              <Phone size={16} />
              Fale Conosco
            </Link>
          </div>

          {/* Botão Mobile */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-pevid-navy border-b border-pevid-yellow/20 px-4 pt-2 pb-6 space-y-4">
          <Link to="/" onClick={() => setIsOpen(false)} className="block py-2 text-gray-200 hover:text-pevid-yellow">Início</Link>
          <Link to="/sobre" onClick={() => setIsOpen(false)} className="block py-2 text-gray-200 hover:text-pevid-yellow">Sobre Nós</Link>
          <Link to="/servicos" onClick={() => setIsOpen(false)} className="block py-2 text-gray-200 hover:text-pevid-yellow">Serviços</Link>
          <Link to="/portfolio" onClick={() => setIsOpen(false)} className="block py-2 text-gray-200 hover:text-pevid-yellow">Portfólio</Link>
          <Link to="/contato" onClick={() => setIsOpen(false)} className="block py-2 text-gray-200 hover:text-pevid-yellow">Contato</Link>
          <Link 
            to="/contato" 
            onClick={() => setIsOpen(false)} 
            className="flex items-center justify-center gap-2 bg-pevid-yellow text-pevid-navy font-bold py-3 rounded-md w-full"
          >
            <Phone size={18} />
            Fale Conosco
          </Link>
        </div>
      )}
    </nav>
  );
}