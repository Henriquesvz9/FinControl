
const request = require('supertest')

jest.mock('../models/movimentacaoModel', () => ({
  buscarTodas: jest.fn(),
  buscarPorId: jest.fn(),
  criar: jest.fn(),
  atualizar: jest.fn(),
  excluir: jest.fn()
}))

const app = require('../server')
const Movimentacao = require('../models/movimentacaoModel')

describe('API de movimentações', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  // Teste de listagem
  test('deve listar movimentações', async () => {
    Movimentacao.buscarTodas.mockResolvedValue([
      {
        id: 1,
        tipo: 'receita',
        descricao: 'Salário',
        valor: '2000.00'
      }
    ])

    const resposta = await request(app)
      .get('/api/movimentacoes')

    expect(resposta.status).toBe(200)
    expect(resposta.body).toHaveLength(1)
    expect(resposta.body[0].descricao).toBe('Salário')
  })

  // Teste de cadastro
  test('deve cadastrar uma receita válida', async () => {
    Movimentacao.criar.mockResolvedValue({
      id: 2,
      tipo: 'receita',
      descricao: 'Freelance',
      valor: '500.00'
    })

    const resposta = await request(app)
      .post('/api/movimentacoes')
      .send({
        tipo: 'receita',
        descricao: 'Freelance',
        valor: 500
      })

    expect(resposta.status).toBe(201)
    expect(resposta.body.descricao).toBe('Freelance')
    expect(Movimentacao.criar).toHaveBeenCalled()
  })

  // Teste de validação
  test('não deve cadastrar valor inválido', async () => {
    const resposta = await request(app)
      .post('/api/movimentacoes')
      .send({
        tipo: 'receita',
        descricao: 'Teste',
        valor: -10
      })

    expect(resposta.status).toBe(400)
    expect(resposta.body.erro).toBe('Informe um valor válido.')
    expect(Movimentacao.criar).not.toHaveBeenCalled()
  })

  // Teste de edição
  test('deve editar uma movimentação', async () => {
    Movimentacao.atualizar.mockResolvedValue({
      alteradas: 1,
      movimentacao: {
        id: 1,
        tipo: 'despesa',
        descricao: 'Conta de luz',
        valor: '150.00'
      }
    })

    const resposta = await request(app)
      .put('/api/movimentacoes/1')
      .send({
        tipo: 'despesa',
        descricao: 'Conta de luz',
        valor: 150
      })

    expect(resposta.status).toBe(200)
    expect(resposta.body.descricao).toBe('Conta de luz')
    expect(Movimentacao.atualizar).toHaveBeenCalled()
  })

  // Teste de ID inválido
  test('não deve editar com ID inválido', async () => {
    const resposta = await request(app)
      .put('/api/movimentacoes/abc')
      .send({
        tipo: 'receita',
        descricao: 'Teste',
        valor: 100
      })

    expect(resposta.status).toBe(400)
    expect(Movimentacao.atualizar).not.toHaveBeenCalled()
  })

  // Teste de exclusão
  test('deve excluir uma movimentação', async () => {
    Movimentacao.excluir.mockResolvedValue(1)

    const resposta = await request(app)
      .delete('/api/movimentacoes/1')

    expect(resposta.status).toBe(200)
    expect(resposta.body.mensagem).toBe(
      'Movimentação excluída com sucesso.'
    )
    expect(Movimentacao.excluir).toHaveBeenCalledWith('1')
  })

  // Teste de movimentação inexistente
  test('deve retornar 404 ao excluir movimentação inexistente', async () => {
    Movimentacao.excluir.mockResolvedValue(0)

    const resposta = await request(app)
      .delete('/api/movimentacoes/999')

    expect(resposta.status).toBe(404)
    expect(resposta.body.erro).toBe('Movimentação não encontrada.')
  })
})
