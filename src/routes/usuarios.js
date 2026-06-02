var express = require("express");
var router = express.Router();

// Atribuindo o caminho das funções do Controller
var usuarioController = require("../controllers/usuarioController.js");

// Criação de rotas do tipo post e get junto com o end-point, correspondente a função do controller
router.post("/cadastrar", function (req, res) {
    usuarioController.cadastrar(req, res);
})

router.post("/autenticar", function (req, res) {
    usuarioController.autenticar(req, res);
});

router.get("/listar", function (req, res) {
    usuarioController.listar(req, res);
});

// Exportando as rotas criadas
module.exports = router;