
const Movimentacao = require('../models/movimentacaoModel')

// Listar movimentações
async function listar(req, res) {
  try {
    const movimentacoes = await Movimentacao.buscarTodas()
    res.json(movimentacoes)
  } catch (erro) {
    console.error('Erro ao buscar movimentações:', erro.message)
    res.status(500).json({ erro: 'Erro ao buscar movimentações.' })
  }
}

// Cadastrar movimentação
async function cadastrar(req, res) {
  const { tipo, descricao, valor } = req.body
  const valorNumerico = Number(valor)

  if (!['receita', 'despesa'].includes(tipo)) {
    return res.status(400).json({ erro: 'Tipo de movimentação inválido.' })
  }

  if (
    valor === undefined ||
    valor === null ||
    valor === '' ||
    !Number.isFinite(valorNumerico) ||
    valorNumerico <= 0
  ) {
    return res.status(400).json({ erro: 'Informe um valor válido.' })
  }

  try {
    const movimentacao = await Movimentacao.criar(
      tipo,
      descricao,
      valorNumerico
    )

    res.status(201).json(movimentacao)
  } catch (erro) {
    console.error('Erro ao cadastrar movimentação:', erro.message)
    res.status(500).json({ erro: 'Erro ao cadastrar movimentação.' })
  }
}

// Editar movimentação
async function editar(req, res) {
  const { id } = req.params
  const { tipo, descricao, valor } = req.body
  const valorNumerico = Number(valor)

  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    return res.status(400).json({ erro: 'ID inválido.' })
  }

  if (!['receita', 'despesa'].includes(tipo)) {
    return res.status(400).json({ erro: 'Tipo inválido.' })
  }

  if (
    valor === undefined ||
    valor === null ||
    valor === '' ||
    !Number.isFinite(valorNumerico) ||
    valorNumerico <= 0
  ) {
    return res.status(400).json({ erro: 'Informe um valor válido.' })
  }

  try {
    const resultado = await Movimentacao.atualizar(
      id,
      tipo,
      descricao,
      valorNumerico
    )

    if (!resultado.movimentacao) {
      return res.status(404).json({ erro: 'Movimentação não encontrada.' })
    }

    res.json(resultado.movimentacao)
  } catch (erro) {
    console.error('Erro ao editar movimentação:', erro.message)
    res.status(500).json({ erro: 'Erro ao editar movimentação.' })
  }
}

// Excluir movimentação
async function excluir(req, res) {
  const { id } = req.params

  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    return res.status(400).json({ erro: 'ID inválido.' })
  }

  try {
    const quantidadeExcluida = await Movimentacao.excluir(id)

    if (quantidadeExcluida === 0) {
      return res.status(404).json({ erro: 'Movimentação não encontrada.' })
    }

    res.json({ mensagem: 'Movimentação excluída com sucesso.' })
  } catch (erro) {
    console.error('Erro ao excluir movimentação:', erro.message)
    res.status(500).json({ erro: 'Erro ao excluir movimentação.' })
  }
}

module.exports = {
  listar,
  cadastrar,
  editar,
  excluir
}
