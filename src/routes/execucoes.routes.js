const express = require('express');
const controller = require('../controllers/execucoes.controller');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/execucoes', controller.listar);
router.get('/execucoes/:id', controller.buscarPorId);
router.post('/execucoes', controller.criar);
router.put('/execucoes/:id', auth, controller.atualizar);
router.delete('/execucoes/:id', auth, controller.deletar);


module.exports = router;