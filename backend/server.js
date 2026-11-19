
require('dotenv').config()

const express = require('express')
const cors = require('cors')

const movimentacaoRoutes = require('./routes/movimentacaoRoutes')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

// Rota inicial
app.get('/', (req, res) => {
  res.send('Servidor FinControl funcionando!')
})

// Rotas das movimentações
app.use('/api/movimentacoes', movimentacaoRoutes)

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})
