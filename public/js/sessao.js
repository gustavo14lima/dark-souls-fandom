// Função para quando o usuário sair, ele é redirecionando para o index.html e o seu sessionStorage (dados temporarios) são apagados
function limparSessao() {
    sessionStorage.clear();
    window.location = "../index.html";
}

// Verificando se o usuário está logado, caso não esteja, ele é redirecionando para o index.html
function verificarUsuarioLogado() {
    if(sessionStorage.EMAIL_USUARIO == undefined || sessionStorage.NOME_USUARIO == undefined) {
        setTimeout(() => {
            window.location = "../index.html"
        }, 200);
    }
}

// Funções para mostrar mensagens de erro ou sucesso
function aguardar() {
    var divAguardar = document.getElementById("div_aguardar");
    divAguardar.style.display = "flex";
}

function finalizarAguardar(texto) {
    var divAguardar = document.getElementById("div_aguardar");
    divAguardar.style.display = "none";

    var divErrosLogin = document.getElementById("div_erros_login");
    if (texto) {
        divErrosLogin.style.display = "flex";
        divErrosLogin.innerHTML = texto;
    }
}
