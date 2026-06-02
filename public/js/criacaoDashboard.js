let proximaAtualizacao;

// Variaveis para a contagem para a criação do gráfico e KPI do "Tópico mais discutido na semana"
let contadorTopicosAjuda = 0;
let contadorTopicosDicas = 0;
let contadorTopicosHistoria = 0;
let contadorTopicosBuilds = 0;

let todosTopicos = [];
let maiorTopico = 0;

// Variaveis para a contagem para a criação do gráfico e KPI do "Dia da semana com mais interatividade"
let contadorSunday = 0;
let contadorMonday = 0;
let contadorTuesday = 0;
let contadorWednesday = 0;
let contadorThursday = 0;
let contadorFriday = 0;
let contadorSaturday = 0;

let todosDias = [];
let maiorDia = 0;

// Variaveis para a contagem e criação da tabela e KPI do "Jogador com mais interatividade"
let rankingPlayer = 1;
let maiorPlayer = 0;

let rankingVoce = 0;

function descobrirTopicoMaisConversadoUsuario(ajuda, dicas, historia, build) {
    // Variaveis para a descoberta da coluna "Tópico que mais conversou"
    let valorDoTopicoMaisDiscutido = 0;
    let arrayDosTopicos = [];

    // Colocando todas as contagens em um array
    arrayDosTopicos.push(ajuda);
    arrayDosTopicos.push(dicas);
    arrayDosTopicos.push(historia);
    arrayDosTopicos.push(build);

    // Fazendo um laço de repetição para verificar qual tópico é o mais comentado
    for(let i = 0; i < arrayDosTopicos.length; i++){
        if(arrayDosTopicos[i] > valorDoTopicoMaisDiscutido) {
            valorDoTopicoMaisDiscutido = arrayDosTopicos[i];
        }
    };
    
    // Verificando qual é o tópico de acordo com a quantidade total e a quantidade de cada tópico
    if(valorDoTopicoMaisDiscutido == ajuda){
        return `Ajuda`
    } else if(valorDoTopicoMaisDiscutido == dicas){
        return `Dicas`
    } else if(valorDoTopicoMaisDiscutido == historia){
        return `História`
    } else if(valorDoTopicoMaisDiscutido == build){
        return `Builds`
    }
};

// Criação da Dashboard do "Tópico mais discutido na semana"
function obterDadosGrafico() {
    // Buscando elementos no HTML de acordo com o id
    let subtitleTopic = document.getElementById('subtitle_topic');
    let subtitleDay = document.getElementById('subtitle_day');
    let subtitlePlayer = document.getElementById('subtitle_player');

    let tablePlayers = document.getElementById('table-players');

    if (proximaAtualizacao != undefined) {
        clearTimeout(proximaAtualizacao);
    }

    // Fazendo uma requisição back-end na rota 'buscarComentarios'
    fetch(`/dashboard/buscarComentarios`, { cache: 'no-store' }).then(function (response) {
        if (response.ok) {            
            response.json().then(function (respostas) {

                respostas.forEach((resposta) => {
                    // Contando a quantidade total de comentário de cada tópico
                    if(resposta.fk_topico == 1){
                        contadorTopicosAjuda ++;
                    } else if(resposta.fk_topico == 2){
                        contadorTopicosDicas ++;
                    } else if(resposta.fk_topico == 3){
                        contadorTopicosHistoria ++;
                    } else if(resposta.fk_topico == 4){
                        contadorTopicosBuilds ++;
                    }
                });

                // Atribuindo todas as contagens de tópicos em um array
                todosTopicos.push(contadorTopicosAjuda);
                todosTopicos.push(contadorTopicosDicas);
                todosTopicos.push(contadorTopicosHistoria);
                todosTopicos.push(contadorTopicosBuilds);
                
                // Laço de repetição para verificar qual é o tópico mais comentado
                for(let i = 0; i < todosTopicos.length; i++){
                    if(todosTopicos[i] > maiorTopico){
                        maiorTopico = todosTopicos[i]
                    }
                }
                
                // Verificando qual é o tópico de acordo com a quantidade total e a quantidade de cada tópico
                if(maiorTopico == contadorTopicosAjuda){
                    subtitleTopic.innerHTML = `Ajuda`
                } else if(maiorTopico == contadorTopicosDicas){
                    subtitleTopic.innerHTML = `Dicas`
                } else if(maiorTopico == contadorTopicosHistoria){
                    subtitleTopic.innerHTML = `História`
                } else if(maiorTopico == contadorTopicosBuilds){
                    subtitleTopic.innerHTML = `Builds`
                }

                // Pegando os dados e atribuindo a função 'plotarGraficoTopicoMaisDiscutido'
                plotarGraficoTopicoMaisDiscutido(respostas, contadorTopicosAjuda, contadorTopicosDicas, contadorTopicosHistoria, contadorTopicosBuilds);

            });
        } else {
            console.error('Nenhum dado encontrado ou erro na API');
        }
    })
        .catch(function (error) {
            console.error(`Erro na obtenção dos dados p/ gráfico: ${error.message}`);
        });

    // Criação da Dashboard do "Dia da semana com mais interatividade"    
    // Fazendo uma requisição back-end na rota 'buscarDiasDosComentarios'
    fetch(`/dashboard/buscarDiasDosComentarios`, { cache: 'no-store' }).then(function (response) {
        if (response.ok) {
            
            response.json().then(function (respostas) {
                // Fazendo uma contagem para cada dia da semana
                respostas.forEach((resposta) => {
                    if(resposta.dt_comentario == "Sunday"){
                        contadorSunday ++;
                    } else if(resposta.dt_comentario == "Monday"){
                        contadorMonday ++;
                    } else if(resposta.dt_comentario == "Tuesday"){
                        contadorTuesday ++;
                    } else if(resposta.dt_comentario == "Wednesday"){
                        contadorWednesday ++;
                    } else if(resposta.dt_comentario == "Thursday"){
                        contadorThursday ++;
                    } else if(resposta.dt_comentario == "Friday"){
                        contadorFriday ++;
                    } else if(resposta.dt_comentario == "Saturday"){
                        contadorSaturday ++;
                    }
                });
            
                // Colocando a contagem em um array
                todosDias.push(contadorSunday);
                todosDias.push(contadorMonday);
                todosDias.push(contadorTuesday);
                todosDias.push(contadorWednesday);
                todosDias.push(contadorThursday);
                todosDias.push(contadorFriday);
                todosDias.push(contadorSaturday);
                
                // Laço de repetição para descobrir qual foi o dia da semana com mais comentários
                for(let i = 0; i < todosDias.length; i++){
                    if(todosDias[i] > maiorDia){
                        maiorDia = todosDias[i]
                    }
                }

                // Verificando qual foi o dia da semana com mais comentários
                if(maiorDia == contadorSunday){
                    subtitleDay.innerHTML = `Domingo`
                } else if(maiorDia == contadorMonday){
                    subtitleDay.innerHTML = `Segunda-Feira`
                } else if(maiorDia == contadorTuesday){
                    subtitleDay.innerHTML = `Terça-Feira`
                } else if(maiorDia == contadorWednesday){
                    subtitleDay.innerHTML = `Quarta-Feira`
                } else if(maiorDia == contadorThursday){
                    subtitleDay.innerHTML = `Quinta-Feira`
                } else if(maiorDia == contadorFriday){
                    subtitleDay.innerHTML = `Sexta-Feira`
                } else if(maiorDia == contadorSaturday){
                    subtitleDay.innerHTML = `Sábado`
                }

                // Pegando os dados e atribuindo a função 'plotarGraficoDiaSemanaMaisDiscutido'
                plotarGraficoDiaSemanaMaisDiscutido(respostas, contadorSunday, contadorMonday, contadorTuesday, contadorWednesday, contadorThursday, contadorFriday, contadorSaturday);
            });
        } else {
            console.error('Nenhum dado encontrado ou erro na API');
        }
    })
        .catch(function (error) {
            console.error(`Erro na obtenção dos dados p/ gráfico: ${error.message}`);
        });

    // Criando a tabela de "Jogador com mais interatividade"
    // Fazendo uma requisição back-end na rota 'buscarUsuariosMaisInterativos'
    fetch(`/dashboard/buscarUsuariosMaisInterativos`, { cache: 'no-store'}).then(function (response) {
        if(response.ok){
            response.json().then(function (respostas) {
                // Descobrindo qual é o jogador com o maior ranking
                for(let i = 0; i < respostas.length; i++){
                    if(maiorPlayer < respostas[i].contagem_topico){
                        maiorPlayer = respostas[i].contagem_topico;
                    }
                }
                respostas.forEach((resposta) => {
                    // Criando um ranking com os 10 (dez) jogadores com mais interatividade
                    if(rankingPlayer <= 10){
                        tablePlayers.innerHTML += `
                            <tr>
                                <th>${rankingPlayer}</th>
                                <th>${resposta.usuario_atual}</th>
                                <th>${descobrirTopicoMaisConversadoUsuario(resposta.contagem_ajuda, resposta.contagem_dica, resposta.contagem_historia, resposta.contagem_builds)}</th>
                                <th>${resposta.contagem_topico}</th>
                            </tr>
                        `
                    }
                    // Se o nome do usuário no ranking for igual ao usuário
                    if(resposta.usuario_atual == sessionStorage.NOME_USUARIO){
                        rankingVoce = rankingPlayer;
                    }

                    rankingPlayer ++;                
                });
                

                // Criando a KPI para mostrar o jogador com mais interatividade
                for(let i = 0; i < respostas.length; i++){
                    if(respostas[i].contagem_topico == maiorPlayer){
                        subtitlePlayer.innerHTML = respostas[i].usuario_atual;
                    }
                }

            });
        } else {
            console.error('A reposta não deu ok');
        }
        // Obter a posição do usuário no ranking de jogadores
        // Fzendo uma requisição back-end na rota 'buscarUsuarioAtual' especificando o nome do usuário atual
        fetch(`/dashboard/buscarUsuarioAtual/${sessionStorage.NOME_USUARIO}`, { cache: 'no-store'}).then(function (response) {        
            if(response.ok){
                response.json().then(function (respostas) {
                    respostas.forEach((resposta) => {
                        // Criando a colocação do usuário atual na tabela 
                        tablePlayers.innerHTML += `
                            <tr class="section-user">
                                <th>${rankingVoce}</th>
                                <th>${resposta.usuario_atual}</th>
                                <th>${descobrirTopicoMaisConversadoUsuario(resposta.contagem_ajuda, resposta.contagem_dica, resposta.contagem_historia, resposta.contagem_builds)}</th>
                                <th>${resposta.contagem_topico}</th>
                            </tr>
                        `
                    });
                });
            } else {
                console.error('A reposta não deu ok');
            }
        })
        .catch(function (error) {
            console.error(`Erro na obtenção dos dados para a tabela: ${error.message}`);
        });
    })
    .catch(function (error) {
        console.error(`Erro na obtenção dos dados para a tabela: ${error.message}`);
    });
}

// Função para criar o gráfico dos tópicos mais discutidos 
function plotarGraficoTopicoMaisDiscutido(resposta, valorAjuda, valorDicas, valorHistoria, valorBuilds) {

    // Criando estrutura para plotar gráfico - dados
    let dados = {
    labels: ['Ajuda', 'Dicas', 'História', 'Builds'],
    datasets: [{
        label: '', 
        data: [], 
        fill: false,
        borderWidth: 1,
        backgroundColor: [
            '#8C7A53',                  
            '#BFA87A',  
            '#A69368',  
            '#8C7B56'  
        ],
        borderColor: '#FFF',
    }]
};

    // No seu loop ou inserção de dados, basta fazer isso:
    dados.datasets[0].data.push(valorAjuda);
    dados.datasets[0].data.push(valorDicas);
    dados.datasets[0].data.push(valorHistoria);
    dados.datasets[0].data.push(valorBuilds);

    // Inserindo valores recebidos em estrutura para plotar o gráfico
    for (i = 0; i < resposta.length; i++) {
        dados.datasets[0].data.push(valorAjuda);
        dados.datasets[0].data.push(valorDicas);
        dados.datasets[0].data.push(valorHistoria);
        dados.datasets[0].data.push(valorBuilds);
    }

    // Criando estrutura para plotar gráfico - config
    const config = {
        type: 'bar',
        data: dados,
        options: {
        plugins: {
            legend: {
                display: false
            }
        }
    }
    };

    // Adicionando gráfico criado em div na tela
    let myChart = new Chart(
        document.getElementById(`grafic-bar`),
        config
    );
}

// Função para criar o gráfico dos dias da semana mais discutidos
function plotarGraficoDiaSemanaMaisDiscutido(resposta, valorSunday, valorMonday, valorTuesday, valorWednesday, valorThursday, valorFriday, valorSaturday) {

    // Criando estrutura para plotar gráfico - dados
    let dados = {
    labels: ['Domingo', 'Segunda-Feira', 'Terça-Feira', 'Quarta-Feira', 'Quinta-Feira', 'Sexta-Feira', 'Sábado'],
    datasets: [{
        label: '', 
        data: [], 
        fill: false,
        borderWidth: 1,
        backgroundColor: `#D9CBA3;`,
        borderColor: '#FFF',
    }]
};

    // No seu loop ou inserção de dados, basta fazer isso:
    dados.datasets[0].data.push(valorSunday);
    dados.datasets[0].data.push(valorMonday);
    dados.datasets[0].data.push(valorTuesday);
    dados.datasets[0].data.push(valorWednesday);
    dados.datasets[0].data.push(valorThursday);
    dados.datasets[0].data.push(valorFriday);
    dados.datasets[0].data.push(valorSaturday);

    // Inserindo valores recebidos em estrutura para plotar o gráfico
    for (i = 0; i < resposta.length; i++) {
        dados.datasets[0].data.push(valorSunday);
        dados.datasets[0].data.push(valorMonday);
        dados.datasets[0].data.push(valorTuesday);
        dados.datasets[0].data.push(valorWednesday);
        dados.datasets[0].data.push(valorThursday);
        dados.datasets[0].data.push(valorFriday);
        dados.datasets[0].data.push(valorSaturday);
    }

    // Criando estrutura para plotar gráfico - config
    const config = {
        type: 'line',
        data: dados,
        options: {
        plugins: {
            legend: {
                display: false
            }
        }
    }
    };

    // Adicionando gráfico criado em div na tela
    let myChart = new Chart(
        document.getElementById(`grafic-line`),
        config
    );
};
