import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContatoPage() {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-extrabold text-pevid-navy mb-4">Fale Conosco</h1>
        <p className="text-lg text-gray-600">Solicite um orçamento para a sua obra ou tire suas dúvidas.</p>
        <div className="w-20 h-1 bg-pevid-yellow mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Informações de Contato */}
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-pevid-yellow rounded-lg text-pevid-navy">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-pevid-navy">Telefone / WhatsApp</h3>
              <p className="text-gray-600">+244 9XX XXX XXX</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-pevid-yellow rounded-lg text-pevid-navy">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-pevid-navy">E-mail</h3>
              <p className="text-gray-600">contato@pevidconstrucao.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-pevid-yellow rounded-lg text-pevid-navy">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-pevid-navy">Localização</h3>
              <p className="text-gray-600">Luanda, Angola</p>
            </div>
          </div>
        </div>

        {/* Formulário */}
        <form className="bg-white p-8 rounded-xl shadow-md border border-gray-100 space-y-4">
          <div>
            <label className="block text-sm font-bold text-pevid-navy mb-1">Nome Completo</label>
            <input type="text" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-pevid-yellow" placeholder="Seu nome" />
          </div>
          <div>
            <label className="block text-sm font-bold text-pevid-navy mb-1">E-mail ou Telefone</label>
            <input type="text" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-pevid-yellow" placeholder="Seu contato" />
          </div>
          <div>
            <label className="block text-sm font-bold text-pevid-navy mb-1">Mensagem / Detalhes da Obra</label>
            <textarea rows="4" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-pevid-yellow" placeholder="Descreva brevemente o seu projeto..."></textarea>
          </div>
          <button type="submit" className="w-full py-3 bg-pevid-navy text-white font-bold rounded-md hover:bg-pevid-navy/90 transition-colors flex items-center justify-center gap-2">
            <Send size={18} /> Enviar Mensagem
          </button>
        </form>
      </div>
    </div>
  );
}