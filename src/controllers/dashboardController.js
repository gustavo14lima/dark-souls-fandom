var dashboardModel = require("../models/dashboardModel");

// Função para mostrar os tópicos de cada comentário
function buscarComentarios(req, res) {
    // Utilizando uma query SQL para mostrar os tópicos de cada comentário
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

// Função para mostrar o dia da semana de cada comentário
function buscarDiasDosComentarios(req, res) {
    // Utilizando uma query SQL para mostrar o dia da semana de cada comentário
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

// Função para mostrar o ranking de usuários com mais comentários
function buscarUsuariosMaisInterativos(req, res) {
    // Utilizando uma query SQL para mostrar o ranking de usuários com mais comentários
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

// Função para mostrar o usuário no ranking de usuários com mais comentários
function buscarUsuarioAtual(req, res) {
    // pegando o nome do usuários a partir do parâmetro do fetch
    var nomeUsuario = req.params.nome_usuario;
    
    // Utilizando uma query SQL para mostrar o usuário no ranking de usuários com mais comentários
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

// Exportando as funções
module.exports = {
    buscarComentarios,
    buscarDiasDosComentarios,
    buscarUsuariosMaisInterativos,
    buscarUsuarioAtual
}