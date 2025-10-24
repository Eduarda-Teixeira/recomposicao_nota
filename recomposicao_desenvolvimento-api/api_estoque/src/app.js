import express from "express";
import cors from "cors";
import { conn } from "./config/sequelize.js";



import produtoRoutes from "./routes/produtoRoutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());


// Conectar banco
conn.sync()

// Rotas
app.use("/api/produtos", produtoRoutes);


export default app;