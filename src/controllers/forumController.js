var forumModel = require("../models/forumModel");

// Função para inserir uma nova mensagem no fórum
function inserirMensagem(req, res){
    // Pegando todas os dados a partir do corpo do JSON
    var mensagem = req.body.mensagemUsuario;
    var id_usuario = req.body.idUsuario;
    var topico_mensagem = req.body.topicoMensagem;

    // Verificando se algum dados está indefinido
    if (mensagem == undefined) {
        res.status(400).send("Sua mensagem está undefined!");
    }else if(id_usuario == undefined){
        res.status(400).send("O id do usuário não pode ser indefinido da mensagem!")
    } else if(topico_mensagem == undefined){
        res.status(400).send("O tópico da mensagem não pode ser indefinido da mensagem!")
    } else {
        
        // Utilizando uma query SQL para inserir uma nova mensagem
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

// Função para listar todas as mensagem
function listarMensagens(req, res) {   
    // pegando o tópico da mensagem a partir do parâmetro do fetch 
    var topicoMensagem = req.params.topico_mensagem;

    // Utilizando uma query sql para listar todas as mensagem com o tópico específico
    forumModel.listarMensagens(topicoMensagem).then((resultado) => {
        res.status(200).json(resultado);
    });
}

// Função para contar todas as mensagens por tópico
function contadorMensagensTopico(req, res) {    
    // pegando o tópico da mensagem a partir do parâmetro do fetch 
    var topicoMensagem = req.params.topico_mensagem;

    // Utilizando uma query sql para contar todos as mensagens a partir de um tópico específico
    forumModel.contadorMensagensTopico(topicoMensagem).then((resultado) => {
        res.status(200).json(resultado);
    });
}

// Função para listar apenas os textos das mensagens de um tópicos específico
function listarTextoMensagem(req, res) {   
    var topicoMensagem = req.params.topico_mensagem;

    // Utilizando uma query sql para mostrar todos os textos das mensagens de um tópicos específico
    forumModel.listarTextoMensagem(topicoMensagem).then((resultado) => {
        res.status(200).json(resultado);
    });
}

// Exportando as funções
module.exports = {
    inserirMensagem,
    listarMensagens,
    contadorMensagensTopico,
    listarTextoMensagem
}