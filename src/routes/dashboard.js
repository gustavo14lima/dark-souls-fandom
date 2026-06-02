var express = require("express");
var router = express.Router();

// Atribuindo o caminho das funções do Controller
var dashboardController = require("../controllers/dashboardController.js");

// Criação de rotas do tipo get junto com o end-point, correspondente a função do controller
router.get("/buscarComentarios", function (req, res) {
    dashboardController.buscarComentarios(req, res);
});

router.get("/buscarDiasDosComentarios", function(req, res) {
    dashboardController.buscarDiasDosComentarios(req, res);
});

router.get("/buscarUsuariosMaisInterativos", function(req, res) {
    dashboardController.buscarUsuariosMaisInterativos(req, res);
});

// A rota abaixo precisa de um parâmetro específico, no caso, o nome do usuário
router.get("/buscarUsuarioAtual/:nome_usuario", function(req, res) {
    dashboardController.buscarUsuarioAtual(req, res);
});

// Exportando as rotas criadas
module.exports = router;