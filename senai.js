const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let produtos = [
  { id: 1, nome: 'Teclado Mecânico', preco: 250.00, estoque: 15 },
  { id: 2, nome: 'Rato Sem Fio', preco: 120.50, estoque: 30 }
];
let proximoId = 3;


app.get('/produtos', (req, res) => {
  res.status(200).json(produtos);
});


app.get('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find(p => p.id === id);

  if (!produto) {
    return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  }

  res.status(200).json(produto);
});


app.post('/produtos', (req, res) => {
  const { nome, preco, estoque } = req.body;

  if (!nome || preco === undefined) {
    return res.status(400).json({ mensagem: 'Nome e preço são obrigatórios.' });
  }

  const novoProduto = {
    id: proximoId++,
    nome,
    preco: parseFloat(preco),
    estoque: estoque !== undefined ? parseInt(estoque) : 0
  };

  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});


app.put('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, preco, estoque } = req.body;
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  }

  produtos[index] = {
    ...produtos[index],
    nome: nome !== undefined ? nome : produtos[index].nome,
    preco: preco !== undefined ? parseFloat(preco) : produtos[index].preco,
    estoque: estoque !== undefined ? parseInt(estoque) : produtos[index].estoque
  };

  res.status(200).json(produtos[index]);
});


app.delete('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  }

  const produtoRemovido = produtos.splice(index, 1);
  res.status(200).json({
    mensagem: 'Produto excluído com sucesso.',
    produto: produtoRemovido[0]
  });
});


app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});