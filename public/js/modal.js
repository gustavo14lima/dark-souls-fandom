async function abrirModal(idMensagem) {
    let mensagemUsuario = await document.getElementById("mensage");
    let modal = await document.getElementById("modal");
    modal.style.display = "flex";
};

async function fecharModal() {
    let modal = await document.getElementById('modal');
    modal.style.display = "none";
}