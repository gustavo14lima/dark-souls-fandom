var usuarioModel = require("../models/usuarioModel.js");

// Função autenticar o Login do usuário
function autenticar(req, res) {
    // Captura das informações atráves do corpo de um JSON 
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    // Verificando se algum campo está indefinido ou não
    if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está indefinida!");
    } else {

        // Utilizando a query SQL para autentifcar o Login do usuário
        usuarioModel.autenticar(email, senha)
            .then(
                function (resultadoAutenticar) {
                    console.log(`\nResultados encontrados: ${resultadoAutenticar.length}`);
                    console.log(`Resultados: ${JSON.stringify(resultadoAutenticar)}`); // transforma JSON em String

                    if (resultadoAutenticar.length == 1) {
                        console.log(resultadoAutenticar);

                        // Utilizando a query SQL para buscar todos os usuário que possuem o email digitado
                        usuarioModel.buscarUsuarioPorEmail(resultadoAutenticar[0].email)
                            .then((resultadoUsuarios) => {
                                if (resultadoUsuarios.length > 0) {
                                    res.json({
                                        id_usuario: resultadoAutenticar[0].id_usuario,
                                        email: resultadoAutenticar[0].email,
                                        nome_usuario: resultadoAutenticar[0].nome_usuario,
                                        senha: resultadoAutenticar[0].senha
                                    });
                                } else {
                                    res.status(204).json({ usuarios: [] });
                                }
                            })
                    } else if (resultadoAutenticar.length == 0) {
                        res.status(403).send("Email e/ou senha inválido(s)");
                    } else {
                        res.status(403).send("Mais de um usuário com o mesmo login e senha!");
                    }
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log("\nHouve um erro ao realizar o login! Erro: ", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }

}

// Função para cadastrar usuário
function cadastrar(req, res) {
    // Captura das informações atráves do corpo de um JSON 
    var nome = req.body.nomeUsuarioServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    // Faça as validações dos valores
    if (nome == undefined) {
        res.status(400).send("Seu nome está undefined!");
    } else if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está undefined!");
    } else {
        
        // Utilizando a query SQL para inserir os dados do usuário no banco de dados
        usuarioModel.cadastrar(nome, email, senha)
        .then(
            function (resultado) {
                res.json(resultado);
            }
        ).catch(
            function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao realizar o cadastro! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

// Função para listar todos os usuários
function listar(req, res) {
    // Utilizando a query SQL para mostrar todos os usuários cadastrados
  usuarioModel.listar().then((resultado) => {
    res.status(200).json(resultado);
  });
}

// Exportando todas as funções
module.exports = {
    autenticar,
    cadastrar,
    listar
}