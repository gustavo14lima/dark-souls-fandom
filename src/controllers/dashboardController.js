var dashboardModel = require("../models/dashboardModel");

function buscarComentarios(req, res) {
    dashboardModel.buscarComentarios().then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar os dados dos comentários.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarDiasDosComentarios(req, res) {
    dashboardModel.buscarDiasDosComentarios().then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar os dados dos comentários.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
} 

module.exports = {
    buscarComentarios,
    buscarDiasDosComentarios
}