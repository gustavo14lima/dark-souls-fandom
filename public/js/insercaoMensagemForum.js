var topico_mensagem;
var contagemTopico;

if(window.location.pathname == `/forum/ajuda.html`){
    topico_mensagem = 1;
} else if(window.location.pathname == `/forum/dica.html`){
    topico_mensagem = 2;
} else if(window.location.pathname == `/forum/historia.html`){
    topico_mensagem = 3;
} else if(window.location.pathname == `/forum/build.html`){
    topico_mensagem = 4;
}

const inputMensagem = document.getElementById('ipt_mensagem');

function inserirMensagem() {
    var mensagem = inputMensagem.value;  
    var id_usuario = sessionStorage.ID_USUARIO;
    
    console.log("Conteúdo da mensagem: ", mensagem);
    console.log("ID do usuário: ", id_usuario);

    fetch("/forum/inserirMensagem", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify({
            mensagemUsuario: mensagem,
            idUsuario: id_usuario,
            topicoMensagem: topico_mensagem
        }),
    })
        .then(function (resposta) {
            console.log("resposta: ", resposta);
            inputMensagem.value = "";
            listarMensagens();
        })
        .catch(function (resposta) {
            console.log(`#ERRO: ${resposta}`);
        });

    return false;
};


function listarMensagens() {
    fetch(`/forum/listarMensagens/${topico_mensagem}`, {
        method: "GET"
    })
    .then(function (resposta) {
        if(resposta.ok){
            resposta.json().then((mensagens) => {
                
                let containerMensage = document.getElementById("container_mensage");
                containerMensage.innerHTML = ""; 
                
                mensagens.forEach((mensagem) => {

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
                    } else {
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
    let containerMensage = document.getElementById("container_mensage");
    containerMensage.scrollTop = containerMensage.scrollHeight;
};

function contarMensagens() {
    fetch(`/forum/contadorMensagensTopico/${topico_mensagem}`, {
        method: "GET"
    })
    .then(function (resultados) {
        if(resultados.ok){
            resultados.json().then((respostas) => {
                respostas.forEach((resposta) => {
                    console.log(contagemTopico);
                    console.log(resposta.contagem);
                    
                    if(contagemTopico != resposta.contagem){
                        listarMensagens();
                    } else {
                        contarMensagens();
                    }
                    contagemTopico = resposta.contagem;
                })
            });
        }
    })
};

setInterval(() => {
    contarMensagens();
}, 2000);