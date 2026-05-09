var express = require("express");
var router = express.Router();

var forumController = require("../controllers/forumController.js");

router.post("/inserirMensagem", function (req, res) {
    forumController.inserirMensagem(req, res);
});

router.get("/listarMensagens/:topico_mensagem", function (req, res) {
    forumController.listarMensagens(req, res);
});

module.exports = router;