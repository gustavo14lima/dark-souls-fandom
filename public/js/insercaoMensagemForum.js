// Váriaveis para atribuir o tópico de mensagem e a contagem de tópicos de todas as mensagens
var topico_mensagem;
var contagemTopico;
var teste = contagemTopico;

// Váriavel para capturar todos os textos das mensagens
let textosMensagens = [];

// Atribuindo o valor de cada tópico na váriavel de acordo com a url
if(window.location.pathname == `/forum/ajuda.html`){
    topico_mensagem = 1;
} else if(window.location.pathname == `/forum/dica.html`){
    topico_mensagem = 2;
} else if(window.location.pathname == `/forum/historia.html`){
    topico_mensagem = 3;
} else if(window.location.pathname == `/forum/build.html`){
    topico_mensagem = 4;
}

// Realizando uma requisição back-end na rota 'listarTextoMensagem' a partir de um tópico de mensagem específico
fetch(`/forum/listarTextoMensagem/${topico_mensagem}`, {
    method: "GET"
})
.then(function (resposta) {
    if(resposta.ok){
        resposta.json().then((mensagens) => {
            mensagens.forEach((mensagem) => {
                // Armazenando todos os textos das mensagens em um array
                textosMensagens.push(mensagem.texto);
            })
        })
    }
})

// Pegando o elemento com o id 'ipt_mensagem'
const inputMensagem = document.getElementById('ipt_mensagem');

// Função para inserir mensagem no banco de dados
function inserirMensagem() {
    var mensagem = inputMensagem.value;  
    var id_usuario = sessionStorage.ID_USUARIO;
    
    // Fazendo uma requisição back-end na rota 'inserirMensagem'
    fetch("/forum/inserirMensagem", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        // Criando um JSON e colocando os dados em seu corpo
        body: JSON.stringify({
            mensagemUsuario: mensagem,
            idUsuario: id_usuario,
            topicoMensagem: topico_mensagem
        }),
    })
    // Toda vez que o usuário enviar uma mensagem, entrará nessa função
    .then(function (resposta) {
        inputMensagem.value = "";
        listarMensagens();
    })
    .catch(function (resposta) {
        console.log(`#ERRO: ${resposta}`);
    });
    
    return false;
};

// Função para listar as mensagens
function listarMensagens() {    
    // Fazendo uma requisição back-end na rota 'listarMensagens' específicando o tópico da mensagem
    fetch(`/forum/listarMensagens/${topico_mensagem}`, {
        method: "GET"
    })
    .then(function (resposta) {
        if(resposta.ok){
            resposta.json().then((mensagens) => {
                
                // Pegando o elemento que possui o id 'container_mensage'
                let containerMensage = document.getElementById("container_mensage");
                containerMensage.innerHTML = ``;
                
                mensagens.forEach((mensagem) => {
                    // Mostrando as mensagens que não são do usuário atual
                    if(mensagem.fk_usuario != sessionStorage.ID_USUARIO){
                        containerMensage.innerHTML += `
                            <div class="mensage user">
                            <h2 class="user">${mensagem.nome_usuario}</h2>
                            <p class="text-user">
                            ${mensagem.texto}
                            </p>
                            <p class="text-time">${mensagem.dt_formatada}</p>
                            </div>
                        `;
                    } 
                    // Mostrando as mensagens que são do usuário atual
                    else {
                        containerMensage.innerHTML += `
                            <div class="mensage you" id="mensage">
                            <div class="section-up">
                            <h2 class="user">${sessionStorage.NOME_USUARIO}</h2>
                            <img onclick="abrirModal(${mensagem.id_comentario})" src="../assets/imgs/clipe-de-papel.png" alt="Clipe de papel" id="open-modal">
                            </div>
                            <p class="text-user">
                            ${mensagem.texto}
                            </p>
                            <p class="text-time">${mensagem.dt_formatada}</p>
                            </div>
                        `;                        
                    }
                });
                // Chamando a função para sempre mostrar o final da sessão
                rolarParaFinal();
                
            });
        } else {
            console.log(resposta);
        }
    })
    .catch(function (resposta) {
        console.log(`#ERRO: ${resposta}`);
    });
};

function rolarParaFinal() {
    // Pegando o elemento que possui o id 'container_mensage'
    let containerMensage = document.getElementById("container_mensage");
    // A página irá ter seu foco na altura total da sessão container_mensage, ou seja, sempre vai mostrar o final da sessão
    containerMensage.scrollTop = containerMensage.scrollHeight;
};

// Função para atualizar as mensagens
async function atualizarMensagens() {    
    let textoAtualizado = true;
    // Fazendo uma requisição no back-end na rota 'listarTextoMensagem' com o tópico da mensagem específico
    fetch(`/forum/listarTextoMensagem/${topico_mensagem}`, {
        method: "GET"
    })
    .then(function (resposta) {
        if(resposta.ok){
            resposta.json().then((mensagens) => {
                
                for(let i = 0; i < mensagens.length; i ++){                    
                    // Caso uma mensagem já esteja no array de mensagens, as mensagens não precisam ser atualizadas
                    // Caso uma nova atualização de um texto da mensagem seja feito, as mensagens precisam ser atualizadas
                    for(let j = 0; j < textosMensagens.length; j++){
                        if(mensagens[i].texto == textosMensagens[j]){
                            textoAtualizado = false;
                            break;
                        }
                    }
                }
            })
        }
    })
    // Fazendo uma requisição back-end na rota 'contadorMensagensTopico' com o tópico da mensagem específico
    fetch(`/forum/contadorMensagensTopico/${topico_mensagem}`, {
        method: "GET"
    })
    .then(function (resultados) {
        if(resultados.ok){
            resultados.json().then((respostas) => {
                respostas.forEach((resposta) => {                    
                    // Atribuindo a contagemTopico a quantidade de mensagens da requisição no back-end 
                    contagemTopico = resposta.contagem;   

                    // Caso a quantidade de tópico seja diferente da requisição back-end ou os textos da mensagens foram atualizados ou modificados, liste todas as mensagens
                    if(contagemTopico != resposta.contagem || textoAtualizado){
                        listarMensagens();
                    }
                })
            });
        }
    })
    
};

// A cada um segundo, irá chamar a função atualizarMensagens()
setInterval(() => {
    atualizarMensagens();    
}, 500);