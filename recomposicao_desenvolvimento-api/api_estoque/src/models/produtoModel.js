import { DataTypes } from "sequelize";
import { conn } from "../config/sequelize.js";

const ProdutoModel = conn.define(
    "produtos",
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        nome: {
            type: DataTypes.STRING(150),
            allowNull: false
        },
        descricao: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        preco: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        quantidade_estoque: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        estoque_minimo: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 5
        },
        codigo_barras: {
            type: DataTypes.STRING(50),
            allowNull: true,
            unique: true
        },
        ativo: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    },
    {
        tableName: "produtos",
        timestamps: true,
        createdAt: "criado_em",
        updatedAt: "atualizado_em"
    }
);

export default ProdutoModel;