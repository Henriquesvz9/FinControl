
const express = require('express')
const router = express.Router()

const movimentacaoController = require('../controllers/movimentacaoController')

// Listar movimentações
router.get('/', movimentacaoController.listar)

// Cadastrar movimentação
router.post('/', movimentacaoController.cadastrar)

// Editar movimentação
router.put('/:id', movimentacaoController.editar)

// Excluir movimentação
router.delete('/:id', movimentacaoController.excluir)

module.exports = router
