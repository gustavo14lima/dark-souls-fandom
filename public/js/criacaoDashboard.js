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


function descobrirTopicoMaisConversadoUsuario(ajuda, dicas, historia, build) {
    // Variaveis para a descoberta da coluna "Tópico que mais conversou"
    let valorDoTopicoMaisDiscutido = 0;
    let arrayDosTopicos = [];
    let rankingVoce = 0;
    
    arrayDosTopicos.push(ajuda);
    arrayDosTopicos.push(dicas);
    arrayDosTopicos.push(historia);
    arrayDosTopicos.push(build);

    
    for(let i = 0; i < arrayDosTopicos.length; i++){
        if(arrayDosTopicos[i] > valorDoTopicoMaisDiscutido) {
            valorDoTopicoMaisDiscutido = arrayDosTopicos[i];
        }
    };
    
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

// O gráfico é construído com três funções:
// 1. obterDadosGrafico -> Traz dados do Banco de Dados para montar o gráfico da primeira vez
// 2. plotarGrafico -> Monta o gráfico com os dados trazidos e exibe em tela
// 3. atualizarGrafico -> Atualiza o gráfico, trazendo novamente dados do Banco

// Esta função *obterDadosGrafico* busca os últimos dados inseridos em tabela de medidas.
// para, quando carregar o gráfico da primeira vez, já trazer com vários dados.
// A função *obterDadosGrafico* também invoca a função *plotarGrafico*

//     Se quiser alterar a busca, ajuste as regras de negócio em src/controllers
//     Para ajustar o "select", ajuste o comando sql em src/models

// Criação da Dashboard do "Tópico mais discutido na semana"
function obterDadosGrafico() {
    let subtitleTopic = document.getElementById('subtitle_topic');
    let subtitleDay = document.getElementById('subtitle_day');
    let subtitlePlayer = document.getElementById('subtitle_player');

    let tablePlayers = document.getElementById('table-players');

    if (proximaAtualizacao != undefined) {
        clearTimeout(proximaAtualizacao);
    }

    fetch(`/dashboard/buscarComentarios`, { cache: 'no-store' }).then(function (response) {
        if (response.ok) {            
            response.json().then(function (respostas) {

                respostas.forEach((resposta) => {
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

                console.log(`Total de comentários em Ajuda: ${contadorTopicosAjuda}`);
                console.log(`Total de comentários em Dicas: ${contadorTopicosDicas}`);
                console.log(`Total de comentários em História: ${contadorTopicosHistoria}`);
                console.log(`Total de comentários em Builds: ${contadorTopicosBuilds}`);

                todosTopicos.push(contadorTopicosAjuda);
                todosTopicos.push(contadorTopicosDicas);
                todosTopicos.push(contadorTopicosHistoria);
                todosTopicos.push(contadorTopicosBuilds);
                
                for(let i = 0; i < todosTopicos.length; i++){
                    if(todosTopicos[i] > maiorTopico){
                        maiorTopico = todosTopicos[i]
                    }
                }
                
                if(maiorTopico == contadorTopicosAjuda){
                    subtitleTopic.innerHTML = `Ajuda`
                } else if(maiorTopico == contadorTopicosDicas){
                    subtitleTopic.innerHTML = `Dicas`
                } else if(maiorTopico == contadorTopicosHistoria){
                    subtitleTopic.innerHTML = `História`
                } else if(maiorTopico == contadorTopicosBuilds){
                    subtitleTopic.innerHTML = `Builds`
                }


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
    fetch(`/dashboard/buscarDiasDosComentarios`, { cache: 'no-store' }).then(function (response) {
        if (response.ok) {
            
            response.json().then(function (respostas) {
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

                console.log(`Total de comentário no Domingo é: ${contadorSunday}`);
                console.log(`Total de comentário na Segunda-Feira é: ${contadorMonday}`);
                console.log(`Total de comentário na Terça-Feira é: ${contadorTuesday}`);
                console.log(`Total de comentário na Quarta-Feira é: ${contadorWednesday}`);
                console.log(`Total de comentário na Quinta-Feira é: ${contadorThursday}`);
                console.log(`Total de comentário na Sexta-Feira é: ${contadorFriday}`);
                console.log(`Total de comentário no Sábado é: ${contadorSaturday}`);
                
                todosDias.push(contadorSunday);
                todosDias.push(contadorMonday);
                todosDias.push(contadorTuesday);
                todosDias.push(contadorWednesday);
                todosDias.push(contadorThursday);
                todosDias.push(contadorFriday);
                todosDias.push(contadorSaturday);
                
                
                for(let i = 0; i < todosDias.length; i++){
                    if(todosDias[i] > maiorDia){
                        maiorDia = todosDias[i]
                    }
                }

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
    fetch(`/dashboard/buscarUsuariosMaisInterativos`, { cache: 'no-store'}).then(function (response) {
        if(response.ok){
            response.json().then(function (respostas) {
                for(let i = 0; i < respostas.length; i++){
                    if(maiorPlayer < respostas[i].contagem_topico){
                        maiorPlayer = respostas[i].contagem_topico;
                    }
                }
                respostas.forEach((resposta) => {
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
                    if(resposta.usuario_atual == sessionStorage.usuario_atual){
                        rankingVoce = rankingPlayer;
                    }

                    rankingPlayer ++;                
                });
                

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
        fetch(`/dashboard/buscarUsuarioAtual/${sessionStorage.usuario_atual}`, { cache: 'no-store'}).then(function (response) {        
            if(response.ok){
                response.json().then(function (respostas) {
                    respostas.forEach((resposta) => {
                        tablePlayers.innerHTML += `
                            <tr class="section-user">
                                <th>${rankingVoce}</th>
                                <th>${resposta.usuario_atual}</th>
                                <th>${descobrirTopicoMaisConversadoUsuario(resposta.contagem_ajuda, resposta.contagem_dica, resposta.contagem_historia, resposta.contagem_builds)}</th>
                                <th>${resposta.contagem_topico}</th>
                            </tr>
                        `                    
                        console.log(`As contagens de ajuda: ${resposta.contagem_ajuda}`);
                        console.log(`As contagens de dica: ${resposta.contagem_dica}`);
                        console.log(`As contagens de historia: ${resposta.contagem_historia}`);
                        console.log(`As contagens de builds: ${resposta.contagem_builds}`);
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

// // Esta função *plotarGrafico* usa os dados capturados na função anterior para criar o gráfico
// // Configura o gráfico (cores, tipo, etc), materializa-o na página e, 
// // A função *plotarGrafico* também invoca a função *atualizarGrafico*
function plotarGraficoTopicoMaisDiscutido(resposta, valorAjuda, valorDicas, valorHistoria, valorBuilds) {

    console.log('iniciando plotagem do gráfico...');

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

    console.log('----------------------------------------------')
    console.log('Estes dados foram recebidos pela funcao "obterDadosGrafico" e passados para "plotarGraficoTopicoMaisDiscutido":')
    console.log(resposta)

    // Inserindo valores recebidos em estrutura para plotar o gráfico
    for (i = 0; i < resposta.length; i++) {
        dados.datasets[0].data.push(valorAjuda);
        dados.datasets[0].data.push(valorDicas);
        dados.datasets[0].data.push(valorHistoria);
        dados.datasets[0].data.push(valorBuilds);
    }

    console.log('----------------------------------------------')
    console.log('O gráfico será plotado com os respectivos valores:')
    console.log('Labels:')
    console.log(`Ajuda, Dicas, História, Builds`)
    console.log('Dados:')
    console.log(dados.datasets)
    console.log('----------------------------------------------')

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

// // Esta função *plotarGrafico* usa os dados capturados na função anterior para criar o gráfico
// // Configura o gráfico (cores, tipo, etc), materializa-o na página e, 
// // A função *plotarGrafico* também invoca a função *atualizarGrafico*
function plotarGraficoDiaSemanaMaisDiscutido(resposta, valorSunday, valorMonday, valorTuesday, valorWednesday, valorThursday, valorFriday, valorSaturday) {

    console.log('iniciando plotagem do gráfico...');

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

    console.log('----------------------------------------------')
    console.log('Estes dados foram recebidos pela funcao "obterDadosGrafico" e passados para "plotarGraficoDiaSemanaMaisDiscutido":')
    console.log(resposta)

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

    console.log('----------------------------------------------')
    console.log('O gráfico será plotado com os respectivos valores:')
    console.log('Labels:')
    console.log(`Domingo, Segunda-Feira, Terça-Feira, Quarta-Feira, Quinta-Feira, Sexta-Feira, Sábado`)
    console.log('Dados:')
    console.log(dados.datasets)
    console.log('----------------------------------------------')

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
