let idMensagem = 0;

async function abrirModal(id) {
    idMensagem = id;
    let mensagemUsuario = await document.getElementById("mensage");
    let modal = await document.getElementById("modal");
    modal.style.display = "flex";
};

async function fecharModal() {
    let modal = await document.getElementById('modal');
    modal.style.display = "none";
}

async function abrirAtualizarMensagem() {
    let modal = await document.getElementById("modal");
    modal.style.display = "none";

    let modalAtualizer = document.getElementById("modal-atualizar");
    modalAtualizer.style.display = "flex";
}

async function fecharAtualizarMensagem() {
    let modalAtualizer = document.getElementById("modal-atualizar");
    modalAtualizer.style.display = "none";
}

async function atualizarMensagem() {
    let textoMensagem = ipt_atualizar_mensagem.value; 

    fetch(`/modal/atualizarMensagem/${idMensagem}`, {
        method: "PUT",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify({
            texto: textoMensagem
        }),
    })
    .then(function (resposta) {
        console.log("resposta: ", resposta);

        if (resposta.ok) {
            cardErro.style.display = "block";

            mensagem_erro.innerHTML =
            "Mensagem atualizada com sucesso!";

            setTimeout(() => {
            window.location = window.location.pathname;
            }, "2000");
        } else {
            throw "Houve um erro ao tentar realizar o cadastro!";
        }
    })
    .catch(function (resposta) {
        console.log(`#ERRO: ${resposta}`);
    });
}