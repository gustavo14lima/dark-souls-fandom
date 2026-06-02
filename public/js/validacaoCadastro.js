// Array para armazenar usuarios cadastrados para validação de código de ativação 
let listaUsuariosCadastrados = [];

function cadastrar() {

// Pegando os dados que o usuário digitou nos inputs do html
var nomeVar = ipt_nome.value.trim();
var emailVar = ipt_email.value.trim();
var senhaVar = ipt_senha.value;
var confirmacaoSenhaVar = ipt_confirmacao_senha.value;
var idUsuarioVincular;

// Atribuindo váriaveis para a validação de senha
let alfabeto = "abcdefghijklmnopqrstuvwxyz";
let numeros = "12345678890";
let caracteresEspeciais = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";

let comprimentoIdeal = false;
let contemLetraMaiuscula = false;
let contemLetraMinuscula = false;
let contemNumero = false;
let contemCaracterEspecial = false;

// Função para validar a senha do usuário
function validacaoSenha(senha){
    if(senha.length >= 12){
        comprimentoIdeal = true;
    }

    // Verificando se a senha do usuário possui letra minuscula
    for(let i = 0; i < senha.length; i++){
        for(let j = 0; j < alfabeto.length; j++){
            if(senha[i] == alfabeto[j].toLowerCase()){
                contemLetraMinuscula = true;
                break;
            }
        };

        // Verificando se a senha do usuário possui letra maiuscula
        for(let j = 0; j < alfabeto.length; j++){
            if(senha[i] == alfabeto[j].toUpperCase()){
                contemLetraMaiuscula = true;
                break;
            }
        };

        // Verificando se a senha do usuário possui número
        for(let j = 0; j < numeros.length; j++){
            if(senha[i] == numeros[j]){
                contemNumero = true;
                break;
            }
        };

        // Verificando se a senha do usuário possui caracter especial
        for(let j = 0; j < caracteresEspeciais.length; j++){
            if(senha[i] == caracteresEspeciais[j]){
                contemCaracterEspecial = true;
                break;
            }
        };
    };

    // Caso contenha todos os requisitos, passe
    if(comprimentoIdeal && contemLetraMinuscula && contemLetraMaiuscula && contemNumero && contemCaracterEspecial){
        return true;
    } else {
        return false;
    }

}

// Verificando se há algum campo em branco
if (
    nomeVar == "" ||
    emailVar == "" ||
    senhaVar == "" ||
    confirmacaoSenhaVar == ""
) {
    // Mensagem de erro
    cardErro.style.display = "block";
    mensagem_erro.innerHTML =
    "Os campos não podem ser nulos!";

    finalizarAguardar();
    return false;
} 
// Verificando se o nome possui mais de 5 caracteres
else if(nomeVar.length <= 5){
    // Mensagem de erro
    cardErro.style.display = "block";
    mensagem_erro.innerHTML =
    "Seu nome não está dentro das nossos parametros! Insira um nome maior que cinco caracteres";

    finalizarAguardar();
    return false;
}
// Verificando se o email possui "@" e ".com"
else if(!emailVar.includes("@") || !emailVar.includes(".com")) {
    // Mensagem de erro
    cardErro.style.display = "block";
    mensagem_erro.innerHTML =
    "Seu email não está seguindo nossos parametros! Insira um e-mail que tenha '@' e '.com'";

    finalizarAguardar();
    return false;
}
// Chamando a função de validação de senha
else if(!validacaoSenha(senhaVar)) {
    // Mensagem de erro
    cardErro.style.display = "block";
    mensagem_erro.innerHTML =
    "Sua senha não está seguindo nossos parametros! <br> Sua senha precisa ter 12 caracteres, letra maiúscula, letra minúscula, número e caractere especial!";

    finalizarAguardar();
    return false;
} else if(confirmacaoSenhaVar != senhaVar){
    // Mensagem de erro
    cardErro.style.display = "block";
    mensagem_erro.innerHTML =
    "Sua senha de confirmação não é igual a sua senha!";

    finalizarAguardar();
    return false;
}else {
    setInterval(sumirMensagem, 5000);
}

// Verificando se o usuário e o e-mail é já existe dentro do banco de dados
for (let i = 0; i < listaUsuariosCadastrados.length; i++) {
    // Caso o nome do usuário e email sejam diferentes do que o usuário colocou, pode criar
    if (listaUsuariosCadastrados[i].nome_usuario != nomeVar && listaUsuariosCadastrados[i].email != emailVar) {
        idUsuarioVincular = listaUsuariosCadastrados[i].id;
        break;
    } else {
        cardErro.style.display = "block";
        if(listaUsuariosCadastrados[i].nome_usuario == nomeVar){
            mensagem_erro.innerHTML = "Nome de usuário já cadastrados!";
        }
        if(listaUsuariosCadastrados[i].email == emailVar){
            mensagem_erro.innerHTML = "E-mail já cadastrados!";
        }
        finalizarAguardar();
    }
}

// Fazendo uma requisição para o banco de dados na rota "cadastrar"
fetch("/usuarios/cadastrar", {
    method: "POST",
    headers: {
    "Content-Type": "application/json",
    },
    // Criando um JSON e colocando em seu corpo os dados essenciais para o cadastro do usuário
    body: JSON.stringify({
        nomeUsuarioServer: nomeVar,
        emailServer: emailVar,
        senhaServer: senhaVar
    }),
})
    .then(function (resposta) {
    if (resposta.ok) {
        // Mensagem de sucesso
        cardErro.style.display = "block";

        mensagem_erro.innerHTML =
        "Cadastro realizado com sucesso! Redirecionando para tela de Login...";

        setTimeout(() => {
        window.location = "login.html";
        }, "2000");

        limparFormulario();
        finalizarAguardar();
    } else {
        throw "Houve um erro ao tentar realizar o cadastro!";
    }
    })
    .catch(function (resposta) {
        console.log(`#ERRO: ${resposta}`);
        finalizarAguardar();
    });

return false;
}

function listar() {
// Fazendo uma requisição back-end na rota "listar"
fetch("/usuarios/listar", {
    method: "GET",
})
    .then(function (resposta) {
        resposta.json().then((usuarios) => {
            usuarios.forEach((usuario) => {
            // Armazenando a resposta do JSON em um array
        listaUsuariosCadastrados.push(usuario);
        });
    });
    })
    .catch(function (resposta) {
        console.log(`#ERRO: ${resposta}`);
    });
}

function sumirMensagem() {
    cardErro.style.display = "none";
}