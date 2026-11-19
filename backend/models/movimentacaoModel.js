
const pool = require('../db')

// Buscar todas as movimentações
async function buscarTodas() {
  const [movimentacoes] = await pool.query(
    'SELECT * FROM movimentacoes ORDER BY data_movimentacao DESC, id DESC'
  )

  return movimentacoes
}

// Buscar movimentação pelo ID
async function buscarPorId(id) {
  const [movimentacoes] = await pool.execute(
    'SELECT * FROM movimentacoes WHERE id = ?',
    [id]
  )

  return movimentacoes[0]
}

// Cadastrar movimentação
async function criar(tipo, descricao, valor) {
  const [resultado] = await pool.execute(
    'INSERT INTO movimentacoes (tipo, descricao, valor) VALUES (?, ?, ?)',
    [tipo, descricao || null, valor]
  )

  return buscarPorId(resultado.insertId)
}

// Atualizar movimentação
async function atualizar(id, tipo, descricao, valor) {
  const [resultado] = await pool.execute(
    'UPDATE movimentacoes SET tipo = ?, descricao = ?, valor = ? WHERE id = ?',
    [tipo, descricao || null, valor, id]
  )

  return {
    alteradas: resultado.affectedRows,
    movimentacao: await buscarPorId(id)
  }
}

// Excluir movimentação
async function excluir(id) {
  const [resultado] = await pool.execute(
    'DELETE FROM movimentacoes WHERE id = ?',
    [id]
  )

  return resultado.affectedRows
}

module.exports = {
  buscarTodas,
  buscarPorId,
  criar,
  atualizar,
  excluir
}
