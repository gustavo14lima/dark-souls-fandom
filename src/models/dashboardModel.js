var database = require("../database/config.js")

// Função quer realiza uma query SQL que mostra o tópico de todos os comentários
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

// Função quer realiza uma query SQL que mostra o dia da semana de todos os comentários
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

// Função quer realiza uma query SQL que mostra o nome do jogador, o total de comentários e a quantidade de comentário em cada tópico de todos os jogadores
function buscarUsuariosMaisInterativos() {
    var instrucaoSql = `
        SELECT
            u.nome_usuario AS usuario_atual,
            COUNT(c.fk_topico) AS contagem_topico,
            (SELECT
                COUNT(c.fk_topico)
            FROM comentario AS c
            JOIN usuario AS u ON c.fk_usuario = u.id_usuario
            WHERE c.fk_topico = 1 AND u.nome_usuario = usuario_atual) AS contagem_ajuda,
            (SELECT
                COUNT(c.fk_topico)
            FROM comentario AS c
            JOIN usuario AS u ON c.fk_usuario = u.id_usuario
            WHERE c.fk_topico = 2 AND u.nome_usuario = usuario_atual) AS contagem_dica,
            (SELECT
                COUNT(c.fk_topico)
            FROM comentario AS c
            JOIN usuario AS u ON c.fk_usuario = u.id_usuario
            WHERE c.fk_topico = 3 AND u.nome_usuario = usuario_atual) AS contagem_historia,
            (SELECT
                COUNT(c.fk_topico)
            FROM comentario AS c
            JOIN usuario AS u ON c.fk_usuario = u.id_usuario
            WHERE c.fk_topico = 4 AND u.nome_usuario = usuario_atual) AS contagem_builds
        FROM usuario AS u
        JOIN comentario AS c ON u.id_usuario = fk_usuario
        JOIN topico_comentario AS tc ON tc.id_topico = c.fk_topico
        WHERE WEEK(c.dt_comentario) = WEEK(NOW())
        GROUP BY u.nome_usuario
        ORDER BY contagem_topico DESC;
    `
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
};

// Função quer realiza uma query SQL que mostra o nome do jogador, o total de comentários e a quantidade de comentário em cada tópico do jogador específico (jogador atual)
function buscarUsuarioAtual(nome_usuario){
    var instrucaoSql = `
        SELECT
            u.nome_usuario AS usuario_atual,
            COUNT(c.fk_topico) AS contagem_topico,
            (SELECT
                COUNT(c.fk_topico)
            FROM comentario AS c
            JOIN usuario AS u ON c.fk_usuario = u.id_usuario
            WHERE c.fk_topico = 1 AND u.nome_usuario = usuario_atual) AS contagem_ajuda,
            (SELECT
                COUNT(c.fk_topico)
            FROM comentario AS c
            JOIN usuario AS u ON c.fk_usuario = u.id_usuario
            WHERE c.fk_topico = 2 AND u.nome_usuario = usuario_atual) AS contagem_dica,
            (SELECT
                COUNT(c.fk_topico)
            FROM comentario AS c
            JOIN usuario AS u ON c.fk_usuario = u.id_usuario
            WHERE c.fk_topico = 3 AND u.nome_usuario = usuario_atual) AS contagem_historia,
            (SELECT
                COUNT(c.fk_topico)
            FROM comentario AS c
            JOIN usuario AS u ON c.fk_usuario = u.id_usuario
            WHERE c.fk_topico = 4 AND u.nome_usuario = usuario_atual) AS contagem_builds
        FROM usuario AS u
        JOIN comentario AS c ON u.id_usuario = c.fk_usuario
        JOIN topico_comentario AS tc ON tc.id_topico = c.fk_topico
        WHERE WEEK(c.dt_comentario) = WEEK(NOW()) AND u.nome_usuario LIKE '${nome_usuario}'
        GROUP BY u.nome_usuario
        LIMIT 1;
    `

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Exportando as funções
module.exports = {
    buscarComentarios,
    buscarDiasDosComentarios,
    buscarUsuariosMaisInterativos,
    buscarUsuarioAtual
};