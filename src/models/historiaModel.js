var database = require("../database/config.js")

function inserirHistoria(mensagem, id_usuario){
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function inserirHistoria():", mensagem, id_usuario);

    var instrucaoSql = `
        INSERT INTO comentario (texto, fk_usuario, fk_topico) VALUES ('${mensagem}', ${id_usuario}, 3);
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function listarMensagensHistoria(){
  console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function listarMensagensHistoria()");

  var instrucaoSql = `SELECT texto, fk_usuario, fk_topico, nome_usuario FROM comentario JOIN usuario ON fk_usuario = id_usuario WHERE fk_topico = 3 ORDER BY id_comentario ASC`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}


module.exports = {
    inserirHistoria,
    listarMensagensHistoria
};