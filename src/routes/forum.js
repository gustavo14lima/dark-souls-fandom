var express = require("express");
var router = express.Router();

// Atribuindo o caminho das funções do Controller
var forumController = require("../controllers/forumController.js");

// Criação de rotas do tipo get e post junto com o end-point, correspondente a função do controller
router.post("/inserirMensagem", function (req, res) {
    forumController.inserirMensagem(req, res);
});

// As rotas abaixo precisão de parâmetros específicos, neste caso, o tópico da mensagem
router.get("/listarMensagens/:topico_mensagem", function (req, res) {
    forumController.listarMensagens(req, res);
});

router.get("/contadorMensagensTopico/:topico_mensagem", function (req, res) {
    forumController.contadorMensagensTopico(req, res);
});

// Criação de rotas do tipo get e post junto com o end-point, correspondente a função do controller
// A rota abaixo precisa de parâmetros específicos, neste caso, o tópico da mensagem
router.get("/listarTextoMensagem/:topico_mensagem", function (req, res) {
    forumController.listarTextoMensagem(req, res);
});

// Exportando as rotas criadas
module.exports = router;