# 🏗️ Pevid Construções — Website Corporativo Moderno

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

Website corporativo multipáginas, moderno e responsivo desenvolvido para a empresa **Pevid Construções**. O projeto foi idealizado para transmitir credibilidade, solidez e inovação no setor de engenharia e edificações, com foco em alta taxa de conversão e excelente experiência do usuário (UX).

---

## 👨‍💻 Autor e Desenvolvedor

Este projeto foi projetado, arquitetado e desenvolvido exclusivamente por:

* **Desenvolvedor:** Edivaldo dos Santos Pedro
* **Cargo:** Técnico de Informática & Desenvolvedor de Software
* **Empresa:** EDME Solutions
* **Localização:** Luanda, Angola

---

## 🚀 Funcionalidades Principais

* **Navegação Multi-Páginas (SPA):** Roteamento fluído sem recarregamento de tela usando `react-router-dom`.
* **Identidade Visual Personalizada:** Paleta de cores baseada no logotipo oficial (Azul Marinho `#202442`, Amarelo Mostarda `#EBB427` e Creme `#F5F4EE`).
* **Galeria de Portfólio Interativa:** Filtro dinâmico por categoria de obra (Residencial, Comercial, Industrial e Reformas) com animações do `framer-motion`.
* **Atendimento Rápido:** Botão flutuante integrado ao WhatsApp para solicitação direta de orçamentos.
* **Layout 100% Responsivo:** Otimizado para telemóveis, tablets e computadores.

---

## 🛠️ Tecnologias Utilizadas

* **[React](https://react.dev/)** — Biblioteca principal para construção da interface.
* **[Vite](https://vitejs.dev/)** — Build tool ultra-rápida para ambiente de desenvolvimento.
* **[Tailwind CSS](https://tailwindcss.com/)** — Framework utilitário para estilização moderna e responsiva.
* **[Framer Motion](https://www.framer.com/motion/)** — Biblioteca para animações e transições fluidas.
* **[React Router DOM](https://reactrouter.com/)** — Gerenciamento de rotas e navegação.
* **[Lucide React](https://lucide.dev/)** — Pacote de ícones minimalistas.

---

## 📂 Estrutura de Pastas

```text
pevid-construcoes/
├── public/
├── src/
│   ├── assets/           # Imagens institucionais e logotipo
│   ├── components/       # Componentes reutilizáveis (Navbar, Footer, Hero, Stats, WhatsAppButton)
│   ├── pages/            # Páginas completas (Home, Sobre, ServicosPage, PortfolioPage, ContatoPage)
│   ├── App.jsx           # Roteamento principal do projeto
│   ├── main.jsx          # Ponto de entrada do React
│   └── index.css         # Configurações globais e diretivas do Tailwind
├── tailwind.config.js    # Injeção das cores institucionais da Pevid
├── postcss.config.js     # Configuração de suporte ao Tailwind
└── package.json          # Gerenciamento de dependências