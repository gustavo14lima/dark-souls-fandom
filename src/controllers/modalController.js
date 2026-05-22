var modalModel = require('../models/modalModel');

function atualizarMensagem(req, res){
    var id = req.params.idMensagem;
    var textoAtualizar = req.body.texto;

    if(id == undefined){
        res.status(400).send(`O id da mensagem está undefined!`);
    } else if(textoAtualizar == undefined){
        res.status(400).send(`O texto para atualizar a mensagem está undefined!`);
    } else {
        modalModel.atualizarMensagem(textoAtualizar, id)
        .then(
            function (resultado) {
                res.json(resultado);
            }
        ).catch(
            function (erro) {
                console.log(erro);
                console.log(
                    "\nHouve um erro ao atualizar a mensagem! Erro: ",
                    erro.sqlMessage
                );
                res.status(500).json(erro.sqlMessage);
            }
        );
    }
};

function deletarMensagem(req, res){
    var id = req.params.idMensagem;

    modalModel.deletarMensagem(id)
    .then(
        function (resultado) {
            res.json(resultado);
        }
    ).catch(
        function (erro) {
            console.log(erro);
            console.log(
                "\nHouve um erro ao deletar a mensagem! Erro: ",
                erro.sqlMessage
            );
            res.status(500).json(erro.sqlMessage);
        }
    );
}

module.exports = {
    atualizarMensagem,
    deletarMensagem
};