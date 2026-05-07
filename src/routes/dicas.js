var express = require("express");
var router = express.Router();

var ajudaController = require("../controllers/dicasController.js");

router.post("/inserirDicas", function (req, res) {
    ajudaController.inserirDica(req, res);
});

router.get("/listarMensagensDicas", function (req, res) {
    ajudaController.listarMensagensDicas(req, res);
});

module.exports = router;