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
        console.log("Houve um erro ao buscar os dias dos comentários.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
} 

function buscarUsuariosMaisInterativos(req, res) {
    dashboardModel.buscarUsuariosMaisInterativos().then(function (resultado) {
        if (resultado.length > 0) {                                 
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar usuários mais interativos.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarUsuarioAtual(req, res) {
    var nomeUsuario = req.params.nome_usuario;
    
    dashboardModel.buscarUsuarioAtual(nomeUsuario).then(function (resultado) {
        if (resultado.length > 0) {                                 
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar usuários mais interativos.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

module.exports = {
    buscarComentarios,
    buscarDiasDosComentarios,
    buscarUsuariosMaisInterativos,
    buscarUsuarioAtual
}