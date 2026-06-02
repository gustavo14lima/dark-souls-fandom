// Definindo ambiente no qual a aplicação se encontra
var ambiente_processo = 'producao';

// Verificando qual é o ambiente que a aplicação se encontra para utilizar o arquivo com váriaveis de ambiente
var caminho_env = ambiente_processo === 'producao' ? '.env' : '.env.dev';

require("dotenv").config({ path: caminho_env });

var express = require("express");
var cors = require("cors");
var path = require("path");
var PORTA_APP = process.env.APP_PORT;
var HOST_APP = process.env.APP_HOST;

// Atribuindo váriavel para a função express
var app = express();

// Atribuindo váriaveis para cada tipo de rota
var indexRouter = require("./src/routes/index.js");
var usuarioRouter = require("./src/routes/usuarios.js");
var forumRouter = require("./src/routes/forum.js");
var dashboardRouter = require("./src/routes/dashboard.js");
var modalRouter = require("./src/routes/modal.js")

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use(cors());

// Definindo o end-point junto com a sua devida rota
app.use("/", indexRouter);
app.use("/usuarios", usuarioRouter);
app.use("/forum", forumRouter);
app.use("/dashboard", dashboardRouter);
app.use("/modal", modalRouter);

// Mensagem de inicialização da aplicação
app.listen(PORTA_APP, function () {
    console.log(`
    Dark Souls Fandom
    \n\n\n                                                                                                 
    Servidor do seu site já está rodando! Acesse o caminho a seguir para visualizar .: http://${HOST_APP}:${PORTA_APP} :. \n\n
    Você está rodando sua aplicação em ambiente de .:${process.env.AMBIENTE_PROCESSO}:. \n\n
    \tSe .:desenvolvimento:. você está se conectando ao banco local. \n
    \tSe .:producao:. você está se conectando ao banco remoto. \n\n
    \t\tPara alterar o ambiente, comente ou descomente as linhas 1 ou 2 no arquivo 'app.js'\n\n`);
});
