let idMensagem = 0;

// Criando uma função assincrona para abrir o modal de acordo com o id da mensagem
async function abrirModal(id) {
    idMensagem = id;
    let mensagemUsuario = await document.getElementById("mensage");
    let modal = await document.getElementById("modal");
    modal.style.display = "flex";
};

// Função para fechar o modal
function fecharModal() {
    let modal = document.getElementById('modal');
    modal.style.display = "none";
}

// Função para abrir o modal para atualizar uma mensagem
function abrirAtualizarMensagem() {
    let modal = document.getElementById("modal");
    modal.style.display = "none";

    let modalAtualizer = document.getElementById("modal-atualizar");
    modalAtualizer.style.display = "flex";
}

// Função para fechar o modal para atualizar uma mensagem
function fecharAtualizarMensagem() {
    let modalAtualizer = document.getElementById("modal-atualizar");
    modalAtualizer.style.display = "none";
}

// Função para atualizar uma mensagem
function atualizarMensagem() {
    // Pegando a mensagem que o usuário colocou no input no html
    let textoMensagem = ipt_atualizar_mensagem.value; 

    // Fazendo uma requisição back-end na rota "atualizarMensagem" especificando o id para atualizar a mensagem
    fetch(`/modal/atualizarMensagem/${idMensagem}`, {
        method: "PUT",
        headers: {
        "Content-Type": "application/json",
        },
        // Criando um JSON com o seu corpo sendo o novo texto da mensagem
        body: JSON.stringify({
            texto: textoMensagem
        }),
    })
    .then(function (resposta) {
        console.log("resposta: ", resposta);

        if (resposta.ok) {
            // Mensagem de sucesso
            cardErro.style.display = "block";

            mensagem_erro.innerHTML =
            "Mensagem atualizada com sucesso!";

            // Em dois segundos, será redirecionado para a mesma tela (como se atualizasse a página)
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

// Função para abrir o modal para deletar uma mensagem
function confirmacaoDeletar() {
    let modal = document.getElementById("modal");
    modal.style.display = "none";

    let modalDeletar = document.getElementById("modal-deletar");
    modalDeletar.style = "flex";
}

// Função para fechar o modal para deletar uma mensagem
function fecharConfirmacaoDeletar() {
    let modalAtualizer = document.getElementById("modal-deletar");
    modalAtualizer.style.display = "none";
}

// Função para deletar uma mensagem
function deletarMensagem() {
    // Fazendo uma requisição para o back-end na rota "deletarMensagem", específicando o id da mensagem para deletar 
    fetch(`/modal/deletarMensagem/${idMensagem}`, {
        method: "DELETE",
        headers: {
        "Content-Type": "application/json",
        }
    })
    .then(function (resposta) {
        if (resposta.ok) {
            // Mensagem de sucesso
            cardErro.style.display = "block";

            mensagem_erro.innerHTML =
            "Mensagem deletada com sucesso!";

            // Em dois segundos, será redirecionado para a mesma tela (como se atualizasse a página)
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
