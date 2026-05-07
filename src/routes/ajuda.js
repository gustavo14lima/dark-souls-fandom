var express = require("express");
var router = express.Router();

var ajudaController = require("../controllers/ajudaController.js");

router.post("/inserirAjuda", function (req, res) {
    ajudaController.inserirAjuda(req, res);
});

router.get("/listarMensagensAjuda", function (req, res) {
    ajudaController.listarMensagensAjuda(req, res);
});

module.exports = router;