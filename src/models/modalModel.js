var database = require("../database/config.js")

function atualizarMensagem(textoAtualizar, idMensagem) {
    var instrucaoSql = `
        UPDATE comentario
        SET texto = '${textoAtualizar}'
        WHERE id_comentario = ${idMensagem};
    `;

    console.log(`Executando a instrução SQL: \n ${instrucaoSql}`);
    return database.executar(instrucaoSql);
}

function deletarMensagem(idMensagem){
    var instrucaoSql = `
        DELETE FROM comentario
        WHERE id_comentario = ${idMensagem};
    `

    console.log(`Executando a instrução SQL: \n ${instrucaoSql}`);
    return database.executar(instrucaoSql);
};


module.exports = {
    atualizarMensagem,
    deletarMensagem
};