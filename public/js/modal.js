let idMensagem = 0;

async function abrirModal(id) {
    idMensagem = id;
    let mensagemUsuario = await document.getElementById("mensage");
    let modal = await document.getElementById("modal");
    modal.style.display = "flex";
};

function fecharModal() {
    let modal = document.getElementById('modal');
    modal.style.display = "none";
}

function abrirAtualizarMensagem() {
    let modal = document.getElementById("modal");
    modal.style.display = "none";

    let modalAtualizer = document.getElementById("modal-atualizar");
    modalAtualizer.style.display = "flex";
}

function fecharAtualizarMensagem() {
    let modalAtualizer = document.getElementById("modal-atualizar");
    modalAtualizer.style.display = "none";
}

function atualizarMensagem() {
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
            throw "Houve um erro ao tentar atualizar a sua mensagem!";
        }
    })
    .catch(function (resposta) {
        console.log(`#ERRO: ${resposta}`);
    });
}

function confirmacaoDeletar() {
    let modal = document.getElementById("modal");
    modal.style.display = "none";

    let modalDeletar = document.getElementById("modal-deletar");
    modalDeletar.style = "flex";
}

function fecharConfirmacaoDeletar() {
    let modalAtualizer = document.getElementById("modal-deletar");
    modalAtualizer.style.display = "none";
}

function deletarMensagem() {
    fetch(`/modal/deletarMensagem/${idMensagem}`, {
        method: "DELETE",
        headers: {
        "Content-Type": "application/json",
        }
    })
    .then(function (resposta) {
        console.log("resposta: ", resposta);

        if (resposta.ok) {
            cardErro.style.display = "block";

            mensagem_erro.innerHTML =
            "Mensagem deletada com sucesso!";

            setTimeout(() => {
            window.location = window.location.pathname;
            }, "2000");
        } else {
            throw "Houve um erro ao tentar deletar sua mensagem!";
        }
    })
    .catch(function (resposta) {
        console.log(`#ERRO: ${resposta}`);
    });
}
