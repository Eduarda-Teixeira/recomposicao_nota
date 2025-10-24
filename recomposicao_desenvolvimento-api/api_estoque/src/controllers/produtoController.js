import ProdutoModel from '../models/produtoModel.js'
    


// Cadastrar novo produto
export const criarProduto = async (request, response) => {
    const { 
        nome, 
        descricao, 
        preco, 
        quantidade_estoque, 
        estoque_minimo,
        codigo_barras,
        categoria_id 
    } = request.body;

    // Validações
    if (!nome) {
        return response.status(400).json({ erro: "Nome é obrigatório" });
    }
    if (!preco) {
        return response.status(400).json({ erro: "Preço é obrigatório" });
    }
    if (!categoria_id) {
        return response.status(400).json({ erro: "Categoria é obrigatória" });
    }

    try {
     

        const novoProduto = await ProdutoModel.create({
            nome,
            descricao,
            preco,
            quantidade_estoque: quantidade_estoque || 0,
            estoque_minimo: estoque_minimo || 5,
            codigo_barras,
            categoria_id
        });

        return response.status(201).json({
            mensagem: "Produto criado com sucesso!",
            produto: novoProduto
        });
    } catch (erro) {
        console.error(erro);
        return response.status(500).json({ 
            erro: "Erro ao criar produto" 
        });
    }
};

// Listar todos os produtos (com paginação)
export const listarProdutos = async (request, response) => {
    const pagina = parseInt(request.query.pagina) || 1;
    const limite = parseInt(request.query.limite) || 10;
    const offset = (pagina - 1) * limite;

    try {
        const resultado = await ProdutoModel.findAndCountAll({
            limit: limite,
            offset: offset,
            order: [["nome", "ASC"]]
        });

        const totalPaginas = Math.ceil(resultado.count / limite);

        return response.status(200).json({
            totalProdutos: resultado.count,
            totalPaginas,
            paginaAtual: pagina,
            produtosPorPagina: limite,
            produtos: resultado.rows
        });
    } catch (erro) {
        console.error(erro);
        return response.status(500).json({ 
            erro: "Erro ao listar produtos" 
        });
    }
};



// Atualizar produto
export const atualizarProduto = async (request, response) => {
    const { id } = request.params;
    const dados = request.body;

    try {
        const produto = await ProdutoModel.findByPk(id);

        if (!produto) {
            return response.status(404).json({ 
                erro: "Produto não encontrado" 
            });
        }

        await produto.update(dados);

        return response.status(200).json({
            mensagem: "Produto atualizado!",
            produto
        });
    } catch (erro) {
        console.error(erro);
        return response.status(500).json({ 
            erro: "Erro ao atualizar produto" 
        });
    }
};

// Deletar produto
export const deletarProduto = async (request, response) => {
    const { id } = request.params;

    try {
        const produto = await ProdutoModel.findByPk(id);

        if (!produto) {
            return response.status(404).json({ 
                erro: "Produto não encontrado" 
            });
        }

        await produto.destroy();

        return response.status(200).json({ 
            mensagem: "Produto deletado com sucesso!" 
        });
    } catch (erro) {
        console.error(erro);
        return response.status(500).json({ 
            erro: "Erro ao deletar produto" 
        });
    }
};

