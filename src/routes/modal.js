var express = require("express");
var router = express.Router();

var modalController = require("../controllers/modalController");

router.put("/atualizarMensagem/:idMensagem", function(req, res) {
    modalController.atualizarMensagem(req, res);
});

router.delete("/deletarMensagem/:idMensagem", function(req, res){
    modalController.deletarMensagem(req, res);
});

module.exports = router;