# A Biblioteca de Arthur Morgan

> Um Projeto Didático Full-Stack sobre Autenticação Baseada em Papéis (RBAC) com React e Node.js

![Badge React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Badge Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Badge JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Badge MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Badge TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

---

## 🎯 Objetivo Principal: Uma Ferramenta de Ensino

Bem-vindo, forasteiro! "A Biblioteca de Arthur Morgan" é mais do que uma simples aplicação web; ela foi construída como uma ferramenta prática e didática para demonstrar e ensinar os conceitos de **Autenticação e Autorização Baseada em Papéis (Role-Based Access Control - RBAC)**.

O objetivo é mostrar, de forma clara e funcional, como diferentes tipos de usuários podem ter acesso a diferentes funcionalidades e dados dentro da mesma aplicação, utilizando um fluxo de autenticação moderno com **JSON Web Tokens (JWT)**.

## 🤠 Sobre o Projeto

Inspirado no universo de Red Dead Redemption 2, o projeto é uma biblioteca virtual onde usuários podem interagir com uma coleção de livros (PDFs). No entanto, o que cada usuário pode fazer é estritamente controlado pelo seu "papel" dentro do nosso acampamento digital.

### Funcionalidades por Papel

#### 👑 Administrador (`admin`)
O "Xerife" do sistema. Tem controle total sobre a biblioteca.
- ✅ Pode visualizar todos os livros.
- ✅ Pode baixar qualquer livro (PDF).
- ✅ Pode adicionar novos livros à coleção através de um formulário de upload.
- ✅ Pode excluir livros existentes.

#### 🤠 Membro do Bando (`subscriber`)
Um usuário de confiança com acesso privilegiado ao conteúdo.
- ✅ Pode visualizar todos os livros.
- ✅ Pode baixar qualquer livro (PDF).
- ❌ **Não pode** adicionar ou excluir livros.

#### 🚶 Viajante Curioso (`common`)
Um visitante com permissões limitadas.
- ✅ Pode visualizar todos os livros (dentro da plataforma).
- ❌ **Não pode** baixar os PDFs.
- ❌ **Não pode** adicionar ou excluir livros.

---

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js:** Ambiente de execução JavaScript no servidor.
- **Express:** Framework para criação da API REST.
- **MongoDB:** Banco de dados NoSQL para armazenar informações de usuários e livros.
- **Mongoose:** ORM para modelagem dos dados do MongoDB.
- **JSON Web Token (JWT):** Para gerar tokens de autenticação seguros após o login.
- **Bcrypt.js:** Para criptografar (hash) as senhas dos usuários antes de salvá-las.
- **Multer:** Middleware para lidar com o upload de arquivos (os PDFs dos livros).

### Frontend
- **React:** Biblioteca para construção da interface de usuário.
- **Vite:** Ferramenta de build extremamente rápida para o desenvolvimento frontend.
- **Tailwind CSS:** Framework de CSS utilitário para estilização rápida e responsiva.
- **React Router DOM:** Para gerenciamento de rotas no lado do cliente.
- **Axios:** Para fazer as requisições HTTP para a API do backend.
- **Context API:** Para gerenciar o estado de autenticação globalmente.

---

## 🚀 Como Executar o Projeto

Siga os passos abaixo para rodar a aplicação em sua máquina local.

### Pré-requisitos
- **Node.js** (versão 18 ou superior)
- **MongoDB** instalado e rodando localmente.

### 1. Configuração do Backend
```bash
# Clone o repositório (ou navegue até a pasta do projeto)
cd backend

# Instale as dependências
npm install

# Crie um arquivo .env na raiz da pasta 'backend' e adicione as seguintes variáveis:
MONGO_URI=mongodb://localhost:27017/bibliotecaJwt
JWT_SECRET=seuSegredoSuperSecretoParaAssinarTokens
PORT=5000

# Popule o banco de dados com os usuários iniciais
node seed.js

# Inicie o servidor do backend
npm start

### 1. Configuração do Frontend
# Em um novo terminal, navegue até a pasta do frontend
cd frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev

🤠 Credenciais de Acesso
Use os seguintes logins para testar os diferentes papéis. A senha para todos é 123.

Papel	Usuário	Senha
Administrador	admin	123
Assinante	assinante	123
Usuário Comum	comum	123

Exportar para as Planilhas
