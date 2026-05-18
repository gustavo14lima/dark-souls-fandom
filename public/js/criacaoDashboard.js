let proximaAtualizacao;

let contadorTopicosAjuda = 0;
let contadorTopicosDicas = 0;
let contadorTopicosHistoria = 0;
let contadorTopicosBuilds = 0;

let todosContadores = [];
let maiorContador = 0;

// O gráfico é construído com três funções:
// 1. obterDadosGrafico -> Traz dados do Banco de Dados para montar o gráfico da primeira vez
// 2. plotarGrafico -> Monta o gráfico com os dados trazidos e exibe em tela
// 3. atualizarGrafico -> Atualiza o gráfico, trazendo novamente dados do Banco

// Esta função *obterDadosGrafico* busca os últimos dados inseridos em tabela de medidas.
// para, quando carregar o gráfico da primeira vez, já trazer com vários dados.
// A função *obterDadosGrafico* também invoca a função *plotarGrafico*

//     Se quiser alterar a busca, ajuste as regras de negócio em src/controllers
//     Para ajustar o "select", ajuste o comando sql em src/models

function obterDadosGrafico() {

    let subtitleTopic = document.getElementById('subtitle_topic');

    if (proximaAtualizacao != undefined) {
        clearTimeout(proximaAtualizacao);
    }

    fetch(`/dashboard/ultimosDados`, { cache: 'no-store' }).then(function (response) {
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

                todosContadores.push(contadorTopicosAjuda);
                todosContadores.push(contadorTopicosDicas);
                todosContadores.push(contadorTopicosHistoria);
                todosContadores.push(contadorTopicosBuilds);
                
                for(let i = 0; i < todosContadores.length; i++){
                    if(todosContadores[i] > maiorContador){
                        maiorContador = todosContadores[i]
                    }
                }
                
                if(maiorContador == contadorTopicosAjuda){
                    subtitleTopic.innerHTML = `Ajuda`
                } else if(maiorContador == contadorTopicosDicas){
                    subtitleTopic.innerHTML = `Dicas`
                } else if(maiorContador == contadorTopicosHistoria){
                    subtitleTopic.innerHTML = `História`
                } else if(maiorContador == contadorTopicosBuilds){
                    subtitleTopic.innerHTML = `Builds`
                }

                plotarGrafico(respostas, contadorTopicosAjuda, contadorTopicosDicas, contadorTopicosHistoria, contadorTopicosBuilds);

            });
        } else {
            console.error('Nenhum dado encontrado ou erro na API');
        }
    })
        .catch(function (error) {
            console.error(`Erro na obtenção dos dados p/ gráfico: ${error.message}`);
        });

}

// // Esta função *plotarGrafico* usa os dados capturados na função anterior para criar o gráfico
// // Configura o gráfico (cores, tipo, etc), materializa-o na página e, 
// // A função *plotarGrafico* também invoca a função *atualizarGrafico*
function plotarGrafico(resposta, valorAjuda, valorDicas, valorHistoria, valorBuilds) {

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
    console.log('Estes dados foram recebidos pela funcao "obterDadosGrafico" e passados para "plotarGrafico":')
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
        document.getElementById(`myChartCanvas`),
        config
    );

    setInterval(() => obterDadosGrafico(), 2000);
}
