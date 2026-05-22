var database = require("../database/config.js")

function inserirMensagem(mensagem, id_usuario, topico_mensagem){
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function inserirMensagem():", mensagem, id_usuario);

    var instrucaoSql = `
        INSERT INTO comentario (texto, fk_usuario, fk_topico) VALUES ('${mensagem}', ${id_usuario}, ${topico_mensagem});
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function listarMensagens(topico_mensagem){
  console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function listarMensagens()")

  var instrucaoSql = `
    SELECT 
        id_comentario,
        texto, 
        fk_usuario, 
        fk_topico, 
        nome_usuario, 
        DATE_FORMAT(dt_comentario, '%H:%i - %d/%m/%Y') AS dt_formatada
    FROM comentario 
    JOIN usuario ON fk_usuario = id_usuario 
    WHERE fk_topico = ${topico_mensagem} 
    ORDER BY id_comentario ASC`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function contadorMensagensTopico(topico_mensagem){
    var instrucaoSql = `
    SELECT
        COUNT(*) AS contagem
    FROM comentario
    WHERE fk_topico = ${topico_mensagem}
    GROUP BY fk_topico;
    `

  return database.executar(instrucaoSql);
}


module.exports = {
    inserirMensagem,
    listarMensagens,
    contadorMensagensTopico
};