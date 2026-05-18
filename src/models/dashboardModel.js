var database = require("../database/config.js")

function buscarDados(){
    var instrucaoSql = `
        SELECT
            *
        FROM comentario;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarDados
};