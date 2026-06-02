var modalModel = require('../models/modalModel');

// Função para atualizar uma mensagem
function atualizarMensagem(req, res){
    // pegando o id da mensagem a partir do parâmetro do fetch
    var id = req.params.idMensagem;
    // Pegando o texto a partir do corpo de um JSON
    var textoAtualizar = req.body.texto;

    // Verificando de algum campo do corpo do JSON está indefinido 
    if(id == undefined){
        res.status(400).send(`O id da mensagem está undefined!`);
    } else if(textoAtualizar == undefined){
        res.status(400).send(`O texto para atualizar a mensagem está undefined!`);
    } else {
        // Utilizando uma query SQL para atualizar uma mensagem a partir do novo conteúdo da mensagem e do ID da mensagem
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

// Função para deletar uma mensagem do usuário
function deletarMensagem(req, res){
    // pegando o id da mensagem a partir do parâmetro do fetch
    var id = req.params.idMensagem;

    // Utilizando a query SQL para deletar a mensagem a partir do id específico da mensagem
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
};

// Exportando as funções
module.exports = {
    atualizarMensagem,
    deletarMensagem
};