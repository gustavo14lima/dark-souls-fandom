var express = require("express");
var router = express.Router();

var buildsController = require("../controllers/buildsController.js");

router.post("/inserirBuilds", function (req, res) {
    buildsController.inserirBuilds(req, res);
});

router.get("/listarMensagensBuilds", function (req, res) {
    buildsController.listarMensagensBuilds(req, res);
});

module.exports = router;