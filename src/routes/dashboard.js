var express = require("express");
var router = express.Router();

var dashboardController = require("../controllers/dashboardController.js");

router.get("/buscarComentarios", function (req, res) {
    dashboardController.buscarComentarios(req, res);
});

router.get("/buscarDiasDosComentarios", function(req, res) {
    dashboardController.buscarDiasDosComentarios(req, res);
});

module.exports = router;