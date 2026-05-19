var database = require("../database/config.js")

function buscarComentarios(){
    var instrucaoSql = `
        SELECT
            fk_topico
        FROM comentario
        WHERE WEEK(dt_comentario) = WEEK(NOW());
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarDiasDosComentarios() {
    var instrucaoSql = `
        SELECT
            DAYNAME(dt_comentario) AS dt_comentario
        FROM comentario
        WHERE WEEK(dt_comentario) = WEEK(NOW());
    `

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
};

module.exports = {
    buscarComentarios,
    buscarDiasDosComentarios
};