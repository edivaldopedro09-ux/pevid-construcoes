import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight, Globe, Share2 } from 'lucide-react';
import logo from '../assets/logo.jpg';

export default function Footer() {
  return (
    <footer className="bg-pevid-navy text-white pt-16 pb-8 border-t border-pevid-yellow/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Coluna 1: Sobre a Empresa */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="Pevid Construção" 
                className="h-12 rounded-md bg-pevid-bg p-1"
                onError={(e) => { e.target.style.display = 'none'; }} // Evita erro se a logo ainda não estiver na pasta
              />
              <span className="font-extrabold text-lg tracking-wider">
                PEVID <span className="text-pevid-yellow">CONSTRUÇÃO</span>
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Construímos sonhos, realizamos futuros. A Pevid Construção é referência em engenharia, infraestrutura e edificações de alto padrão.
            </p>
            
            {/* Redes Sociais com ícones genéricos e funcionais */}
            <div className="flex gap-3 pt-2">
              <a href="#" aria-label="Website" className="p-2.5 bg-white/5 rounded-full hover:bg-pevid-yellow hover:text-pevid-navy transition-all">
                <Globe size={18} />
              </a>
              <a href="#" aria-label="Redes Sociais" className="p-2.5 bg-white/5 rounded-full hover:bg-pevid-yellow hover:text-pevid-navy transition-all">
                <Share2 size={18} />
              </a>
            </div>
          </div>

          {/* Coluna 2: Navegação Rápida */}
          <div>
            <h4 className="text-pevid-yellow font-bold uppercase tracking-wider text-sm mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-pevid-yellow transition-colors flex items-center gap-1"><ArrowUpRight size={14}/> Início</Link></li>
              <li><Link to="/sobre" className="hover:text-pevid-yellow transition-colors flex items-center gap-1"><ArrowUpRight size={14}/> Sobre Nós</Link></li>
              <li><Link to="/servicos" className="hover:text-pevid-yellow transition-colors flex items-center gap-1"><ArrowUpRight size={14}/> Nossos Serviços</Link></li>
              <li><Link to="/portfolio" className="hover:text-pevid-yellow transition-colors flex items-center gap-1"><ArrowUpRight size={14}/> Portfólio de Obras</Link></li>
              <li><Link to="/contato" className="hover:text-pevid-yellow transition-colors flex items-center gap-1"><ArrowUpRight size={14}/> Solicitando Orçamento</Link></li>
            </ul>
          </div>

          {/* Coluna 3: Serviços Principais */}
          <div>
            <h4 className="text-pevid-yellow font-bold uppercase tracking-wider text-sm mb-4">Especialidades</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Construção Residencial de Luxo</li>
              <li>Edificações Comerciais</li>
              <li>Galpões Industriais</li>
              <li>Reformas e Estruturação</li>
              <li>Gestão e Gerenciamento de Obras</li>
            </ul>
          </div>

          {/* Coluna 4: Contato & Endereço */}
          <div>
            <h4 className="text-pevid-yellow font-bold uppercase tracking-wider text-sm mb-4">Contato Direto</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="text-pevid-yellow shrink-0 mt-1" size={18} />
                <span>Luanda, Angola</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-pevid-yellow shrink-0" size={18} />
                <span>+244 9XX XXX XXX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-pevid-yellow shrink-0" size={18} />
                <span>geral@pevidconstrucao.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divisória e Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} Pevid Construção. Todos os direitos reservados.</p>
          <p>Construindo com Rigor, Qualidade e Segurança.</p>
        </div>
      </div>
    </footer>
  );
}