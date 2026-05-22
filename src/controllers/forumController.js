var forumModel = require("../models/forumModel");

function inserirMensagem(req, res){
    var mensagem = req.body.mensagemUsuario;
    var id_usuario = req.body.idUsuario;
    var topico_mensagem = req.body.topicoMensagem;

    // Faça as validações dos valores
    if (mensagem == undefined) {
        res.status(400).send("Sua mensagem está undefined!");
    }else if(id_usuario == undefined){
        res.status(400).send("O id do usuário não pode ser indefinido da mensagem!")
    } else if(topico_mensagem == undefined){
        res.status(400).send("O tópico da mensagem não pode ser indefinido da mensagem!")
    } else {
        
        // Passe os valores como parâmetro e vá para o arquivo usuarioModel.js
        forumModel.inserirMensagem(mensagem, id_usuario, topico_mensagem)
        .then(
            function (resultado) {
                res.json(resultado);
            }
        ).catch(
            function (erro) {
                console.log(erro);
                console.log(
                    "\nHouve um erro ao realizar o cadastro da mensagem! Erro: ",
                    erro.sqlMessage
                );
                res.status(500).json(erro.sqlMessage);
            }
            );
    }  
};

function listarMensagens(req, res) {    
    var topicoMensagem = req.params.topico_mensagem;

    forumModel.listarMensagens(topicoMensagem).then((resultado) => {
        res.status(200).json(resultado);
    });
}

function contadorMensagensTopico(req, res) {    
    var topicoMensagem = req.params.topico_mensagem;

    forumModel.contadorMensagensTopico(topicoMensagem).then((resultado) => {
        res.status(200).json(resultado);
    });
}

module.exports = {
    inserirMensagem,
    listarMensagens,
    contadorMensagensTopico
}