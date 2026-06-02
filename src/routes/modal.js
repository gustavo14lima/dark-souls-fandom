var express = require("express");
var router = express.Router();

// Atribuindo o caminho das funções do Controller
var modalController = require("../controllers/modalController");

// Criação de rotas do tipo put e delete junto com o end-point, correspondente a função do controller
// As rotas abaixo precisão de parâmetros específicos, neste caso, o id da mensagem
router.put("/atualizarMensagem/:idMensagem", function(req, res) {
    modalController.atualizarMensagem(req, res);
});

router.delete("/deletarMensagem/:idMensagem", function(req, res){
    modalController.deletarMensagem(req, res);
});

// Exportando as rotas criadas
module.exports = router;