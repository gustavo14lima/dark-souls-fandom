// Array para armazenar usuarios cadastrados para validação de código de ativação 
let listaUsuariosCadastrados = [];

function cadastrar() {

//Recupere o valor da nova input pelo nome do id
// Agora vá para o método fetch logo abaixo
var nomeVar = ipt_nome.value;
var emailVar = ipt_email.value;
var senhaVar = ipt_senha.value;
var confirmacaoSenhaVar = ipt_confirmacao_senha.value;
var idUsuarioVincular;

let alfabeto = "abcdefghijklmnopqrstuvwxyz";
let numeros = "12345678890";
let caracteresEspeciais = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";

function validacaoSenha(senha){
    let comprimentoIdeal = false;
    let contemLetraMaiuscula = false;
    let contemLetraMinuscula = false;
    let contemNumero = false;
    let contemCaracterEspecial = false;

    if(senha.length >= 12){
        comprimentoIdeal = true;
    }

    for(let i = 0; i < senha.length; i++){
        for(let j = 0; j < alfabeto.length; j++){
            if(senha[i] == alfabeto[j].toLowerCase()){
                contemLetraMinuscula = true;
                break;
            }
        };

        for(let j = 0; j < alfabeto.length; j++){
            if(senha[i] == alfabeto[j].toUpperCase()){
                contemLetraMaiuscula = true;
                break;
            }
        };

        for(let j = 0; j < numeros.length; j++){
            if(senha[i] == numeros[j]){
                contemNumero = true;
                break;
            }
        };

        for(let j = 0; j < caracteresEspeciais.length; j++){
            if(senha[i] == alfabeto[j].toLowerCase()){
                contemCaracterEspecial = true;
                break;
            }
        };
    };

    if(comprimentoIdeal && contemLetraMinuscula && contemLetraMaiuscula && contemNumero && contemCaracterEspecial){
        return false;
    } else {
        return true;
    }

}

// Verificando se há algum campo em branco
if (
    nomeVar == "" ||
    emailVar == "" ||
    senhaVar == "" ||
    confirmacaoSenhaVar == ""
) {
    cardErro.style.display = "block";
    mensagem_erro.innerHTML =
    "Os campos não podem ser nulos!";
    finalizarAguardar();
    return false;
} 
// Validações específicas para cada campo
else if(nomeVar.length <= 5){
    cardErro.style.display = "block";
    mensagem_erro.innerHTML =
    "Seu nome não está dentro das nossos parametros! Insira um nome maior que cinco caracteres";
    finalizarAguardar();
    return false;
}else if(!emailVar.includes("@") || !emailVar.includes(".com")) {
    cardErro.style.display = "block";
    mensagem_erro.innerHTML =
    "Seu email não está seguindo nossos parametros! Insira um e-mail que tenha '@' e '.com'";

    finalizarAguardar();
    return false;
}else if(validacaoSenha(senhaVar)) {
    cardErro.style.display = "block";
    mensagem_erro.innerHTML =
    "Sua senha não está seguindo nossos parametros! <br> Sua senha precisa ter 12 caracteres, letra maiúscula, letra minúscula, número e caractere especial!";

    finalizarAguardar();
    return false;
} else if(confirmacaoSenhaVar != senhaVar){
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
    if (listaUsuariosCadastrados[i].nome_usuario != nomeVar && listaUsuariosCadastrados[i].email != emailVar) {
        idUsuarioVincular = listaUsuariosCadastrados[i].id;
        console.log("Nome de usuário e E-mail válido.");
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

// Enviando o valor da nova input
fetch("/usuarios/cadastrar", {
    method: "POST",
    headers: {
    "Content-Type": "application/json",
    },
    body: JSON.stringify({
        // crie um atributo que recebe o valor recuperado aqui
        // Agora vá para o arquivo routes/usuario.js

        // Todos os valores que eu estiver atribuindo neste arquivo, vão ser utilizadas/"pegadas" no arquivo usuarioController.js 
        nomeUsuarioServer: nomeVar,
        emailServer: emailVar,
        senhaServer: senhaVar
    }),
})
    .then(function (resposta) {
    console.log("resposta: ", resposta);

    if (resposta.ok) {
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

// Listando usuarios cadastradas 
function listar() {
fetch("/usuarios/listar", {
    method: "GET",
})
    .then(function (resposta) {
    resposta.json().then((usuarios) => {
        usuarios.forEach((usuario) => {
        listaUsuariosCadastrados.push(usuario);

        console.log("listaUsuariosCadastrados")
        console.log(listaUsuariosCadastrados[0].nome_usuario)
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