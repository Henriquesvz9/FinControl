
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [movimentacoes, setMovimentacoes] = useState([])
  const [valorReceita, setValorReceita] = useState('')
  const [valorDespesa, setValorDespesa] = useState('')
  const [descricaoReceita, setDescricaoReceita] = useState('')
  const [descricaoDespesa, setDescricaoDespesa] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  // Estados da edição
  const [idEditando, setIdEditando] = useState(null)
  const [tipoEditando, setTipoEditando] = useState('receita')
  const [descricaoEditando, setDescricaoEditando] = useState('')
  const [valorEditando, setValorEditando] = useState('')

  const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/movimentacoes'

  // Buscar movimentações no banco
  useEffect(() => {
    async function buscarMovimentacoes() {
      try {
        const resposta = await fetch(API)

        if (!resposta.ok) {
          throw new Error('Não foi possível buscar as movimentações.')
        }

        const dados = await resposta.json()
        setMovimentacoes(dados)
      } catch (erro) {
        setErro(erro.message)
      } finally {
        setCarregando(false)
      }
    }

    buscarMovimentacoes()
  }, [])

  // Cadastrar movimentação
  async function adicionarMovimentacao(tipo, valor, descricao) {
    if (!Number.isFinite(valor) || valor <= 0) {
      alert('Digite um valor válido.')
      return
    }

    try {
      const resposta = await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          tipo,
          descricao: descricao.trim() || (tipo === 'receita' ? 'Receita' : 'Despesa'),
          valor
        })
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Erro ao cadastrar movimentação.')
      }

      setMovimentacoes(prev => [dados, ...prev])
      setErro('')

      if (tipo === 'receita') {
        setValorReceita('')
        setDescricaoReceita('')
      } else {
        setValorDespesa('')
        setDescricaoDespesa('')
      }
    } catch (erro) {
      setErro(erro.message)
    }
  }

  // Preparar movimentação para edição
  function iniciarEdicao(item) {
    setIdEditando(item.id)
    setTipoEditando(item.tipo)
    setDescricaoEditando(item.descricao || '')
    setValorEditando(String(item.valor))
  }

  // Cancelar edição
  function cancelarEdicao() {
    setIdEditando(null)
    setTipoEditando('receita')
    setDescricaoEditando('')
    setValorEditando('')
  }

  // Salvar edição
  async function salvarEdicao(id) {
    const valor = Number(valorEditando)

    if (!Number.isFinite(valor) || valor <= 0) {
      alert('Digite um valor válido.')
      return
    }

    try {
      const resposta = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          tipo: tipoEditando,
          descricao: descricaoEditando.trim() || (tipoEditando === 'receita' ? 'Receita' : 'Despesa'),
          valor
        })
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Erro ao editar movimentação.')
      }

      setMovimentacoes(prev =>
        prev.map(item => item.id === id ? dados : item)
      )

      cancelarEdicao()
      setErro('')
    } catch (erro) {
      setErro(erro.message)
    }
  }

  // Excluir movimentação
  async function excluirMovimentacao(id) {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir esta movimentação?'
    )

    if (!confirmar) return

    try {
      const resposta = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Erro ao excluir movimentação.')
      }

      setMovimentacoes(prev =>
        prev.filter(item => item.id !== id)
      )

      setErro('')
    } catch (erro) {
      setErro(erro.message)
    }
  }

  // Calcular totais
  const receitas = movimentacoes
    .filter(item => item.tipo === 'receita')
    .reduce((total, item) => total + Number(item.valor), 0)

  const despesas = movimentacoes
    .filter(item => item.tipo === 'despesa')
    .reduce((total, item) => total + Number(item.valor), 0)

  const saldo = receitas - despesas

  // Formatar moeda
  function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })
  }

  // Formatar data
  function formatarData(data) {
    return new Date(data).toLocaleDateString('pt-BR')
  }

  return (
    <main className="app">
      <header className="topbar">
        <h1>FinControl</h1>
        <p>Seu controle financeiro em um só lugar.</p>
      </header>

      <section className="dashboard">
        <h2>Visão geral</h2>
        <p>Bem-vindo ao seu painel financeiro.</p>

        <div className="cards">
          <div className="card">
            <h3>Saldo atual</h3>
            <p className={
              saldo > 0 ? 'saldo-positivo' :
              saldo < 0 ? 'saldo-negativo' : 'saldo-zero'
            }>
              {formatarMoeda(saldo)}
            </p>
          </div>

          <div className="card">
            <h3>Receitas</h3>
            <p>{formatarMoeda(receitas)}</p>

            <input
              type="text"
              placeholder="Descrição da receita"
              value={descricaoReceita}
              onChange={e => setDescricaoReceita(e.target.value)}
            />

            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Valor da receita"
              value={valorReceita}
              onChange={e => setValorReceita(e.target.value)}
            />

            <button
              onClick={() => adicionarMovimentacao(
                'receita',
                Number(valorReceita),
                descricaoReceita
              )}
            >
              Adicionar receita
            </button>
          </div>

          <div className="card">
            <h3>Despesas</h3>
            <p>{formatarMoeda(despesas)}</p>

            <input
              type="text"
              placeholder="Descrição da despesa"
              value={descricaoDespesa}
              onChange={e => setDescricaoDespesa(e.target.value)}
            />

            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Valor da despesa"
              value={valorDespesa}
              onChange={e => setValorDespesa(e.target.value)}
            />

            <button
              onClick={() => adicionarMovimentacao(
                'despesa',
                Number(valorDespesa),
                descricaoDespesa
              )}
            >
              Adicionar despesa
            </button>
          </div>
        </div>
      </section>

      <section className="historico">
        <h2>Histórico de movimentações</h2>

        {carregando ? (
          <p>Carregando movimentações...</p>
        ) : erro ? (
          <p>{erro}</p>
        ) : movimentacoes.length === 0 ? (
          <p>Nenhuma movimentação registrada.</p>
        ) : (
          <div className="lista-historico">
            {movimentacoes.map(item => (
              <div className="item-historico" key={item.id}>
                {idEditando === item.id ? (
                  <div className="form-edicao">
                    <h3>Editar movimentação</h3>

                    <select
                      value={tipoEditando}
                      onChange={e => setTipoEditando(e.target.value)}
                    >
                      <option value="receita">Receita</option>
                      <option value="despesa">Despesa</option>
                    </select>

                    <input
                      type="text"
                      placeholder="Descrição"
                      value={descricaoEditando}
                      onChange={e => setDescricaoEditando(e.target.value)}
                    />

                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="Valor"
                      value={valorEditando}
                      onChange={e => setValorEditando(e.target.value)}
                    />

                    <div className="botoes-edicao">
                      <button onClick={() => salvarEdicao(item.id)}>
                        Salvar
                      </button>

                      <button onClick={cancelarEdicao}>
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <span>
                        {item.tipo === 'receita' ? 'Receita' : 'Despesa'}
                        {' - '}
                        {item.descricao}
                      </span>

                      <p>{formatarData(item.data_movimentacao)}</p>
                    </div>

                    <div className="acoes-historico">
                      <strong className={
                        item.tipo === 'receita'
                          ? 'valor-receita'
                          : 'valor-despesa'
                      }>
                        {item.tipo === 'receita' ? '+' : '-'}{' '}
                        {formatarMoeda(Number(item.valor))}
                      </strong>

                      <button
                        className="editar-btn"
                        onClick={() => iniciarEdicao(item)}
                      >
                        Editar
                      </button>

                      <button
                        className="excluir-btn"
                        onClick={() => excluirMovimentacao(item.id)}
                      >
                        Excluir
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App
