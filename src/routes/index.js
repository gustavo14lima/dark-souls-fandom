var express = require("express");
var router = express.Router();

// Criando a rota raiz do projeto. Que irá renderizar o index.html
router.get("/", function (req, res) {
    res.render("index");
});

// Exportando a rota
module.exports = router;