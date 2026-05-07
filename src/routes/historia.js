var express = require("express");
var router = express.Router();

var historiaController = require("../controllers/historiaController.js");

router.post("/inserirHistoria", function (req, res) {
    historiaController.inserirHistoria(req, res);
});

router.get("/listarMensagensHistoria", function (req, res) {
    historiaController.listarMensagensHistoria(req, res);
});

module.exports = router;