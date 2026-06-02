function entrar() {
    aguardar();

    // Pegando o email e senha de inputs no html
    var emailVar = ipt_email.value;
    var senhaVar = ipt_senha.value;

    // Verificando se estão vazios
    if (emailVar == "" || senhaVar == "") {
        // Mensagem de erro
        cardErro.style.display = "block"
        mensagem_erro.innerHTML = "Os campos apresentados não podem estar vazios!";
        finalizarAguardar();
        return false;
    } else {
        setInterval(sumirMensagem, 5000)
    }

    // Fazendo uma requisição para o back-end na rota "autenticar"
    fetch("/usuarios/autenticar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        // Criando um JSON e colocando em seu corpo o email e senha do usuário
        body: JSON.stringify({
            emailServer: emailVar,
            senhaServer: senhaVar
        })
    }).then(function (resposta) {
        console.log("ESTOU NO THEN DO entrar()!")
        console.log("resposta: ", resposta);

        if (resposta.ok) {
            resposta.json().then(json => {
                // Atribuindo ao sessionStorage (salvar dados temporários) a resposta da requisição
                sessionStorage.EMAIL_USUARIO = json.email;
                sessionStorage.NOME_USUARIO = json.nome_usuario;
                sessionStorage.ID_USUARIO = json.id_usuario;
                // Mensagem de sucesso
                cardErro.style.display = "block"
                mensagem_erro.innerHTML = "Login realizado com sucesso! Você está sendo direcionado para a nossa home...";

                setTimeout(function () {
                    window.location = "home.html";
                }, 2000); // apenas para exibir o loading

            });
        
        } else {
            // Mensagem de erro
            cardErro.style.display = "block"
            mensagem_erro.innerHTML = "Email ou Senha estão incorretos! Tente novamente";

            console.log("Houve um erro ao tentar realizar o login!");

            resposta.text().then(texto => {
                console.error(texto);
                finalizarAguardar(texto);
            });
        }

    }).catch(function (erro) {
        console.log(erro);
    })

    return false;
}

function sumirMensagem() {
    cardErro.style.display = "none"
}
