# 🚀 DevLivery API — Back-end

O **DevLivery** é uma API REST completa para plataformas de delivery de comida, desenvolvida de ponta a ponta em JavaScript utilizando o ecossistema Node.js. Este projeto foi estruturado com foco em boas práticas de mercado, arquitetura em camadas, segurança de dados e alta escalabilidade.

---

## 🛠️ Tecnologias Utilizadas

* **Runtime:** Node.js (ES6 Modules com `import`/`export`)
* **Framework Web:** Express
* **Banco de Dados NoSQL:** MongoDB Atlas (Nuvem)
* **Modelagem de Dados:** Mongoose
* **Segurança e Criptografia:** JWT (JSON Web Tokens) & Bcryptjs
* **Variáveis de Ambiente:** Dotenv
* **Ambiente de Desenvolvimento:** Nodemon

---

## 🏗️ Arquitetura do Projeto

A aplicação foi organizada seguindo uma arquitetura em camadas (*Layered Architecture*) para garantir a separação de responsabilidades e facilitar a manutenção do código:

```text
src/
├── config/        # Configuração e conexão com o banco de dados (MongoDB Atlas)
├── controllers/   # Regras de negócio e lógica dos endpoints
├── middlewares/   # Interceptadores de segurança (Autenticação e níveis de acesso)
├── models/        # Schemas e validações do Mongoose
├── routes/        # Definição e mapeamento dos endpoints HTTP
└── app.js         # Arquivo central de inicialização do servidor