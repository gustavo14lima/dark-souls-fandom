var database = require("../database/config.js")

// Função quer realiza uma query SQL que atualiza uma mensagem a partir do id da mensagem específica e do novo conteúdo da mensagem
function atualizarMensagem(textoAtualizar, idMensagem) {
    var instrucaoSql = `
        UPDATE comentario
        SET texto = '${textoAtualizar}'
        WHERE id_comentario = ${idMensagem};
    `;

    console.log(`Executando a instrução SQL: \n ${instrucaoSql}`);
    return database.executar(instrucaoSql);
}

// Função quer realiza uma query SQL que deleta uma mensagem a partir do id da mensagem específica
function deletarMensagem(idMensagem){
    var instrucaoSql = `
        DELETE FROM comentario
        WHERE id_comentario = ${idMensagem};
    `

    console.log(`Executando a instrução SQL: \n ${instrucaoSql}`);
    return database.executar(instrucaoSql);
};

// Exportando as funções
module.exports = {
    atualizarMensagem,
    deletarMensagem
};