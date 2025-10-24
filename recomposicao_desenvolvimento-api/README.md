# API de Gerenciamento de Estoque

API RESTful para controle de estoque de produtos com categorias.

## 🚀 Tecnologias

- Node.js
- Express.js
- Nodemon
- Sequelize

## 📦 Instalação
```bash
npm install
```

## ⚙️ Configuração

1. Crie o banco de dados:
```sql
CREATE DATABASE db_estoque;
```

2. Configure suas credenciais em `src/config/sequelize.js`

## ▶️ Executar
```bash
npm run dev
```

## 📌 Endpoints

### Produtos
- POST /api/produtos - Criar produto
- GET /api/produtos - Listar todos (com paginação)
- GET /api/produtos/:id - Buscar por ID
- PUT /api/produtos/:id - Atualizar
- DELETE /api/produtos/:id - Deletar


## 👨‍💻 Autor

Maria Eduarda Santos Teixeira