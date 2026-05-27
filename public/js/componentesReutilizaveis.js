let header = document.querySelector('.header');
let footer = document.querySelector('.footer');
let headerHome = document.querySelector('.header-home');
let modalForum = document.querySelector('.modal-forum');
let modalAtualizer = document.querySelector('.modal-atualizar');
let alerta = document.querySelector('.alerta');
let modalDeletar = document.querySelector('.modal-deletar')

if(header != null){
    header.innerHTML = `
        <header class="cor-primaria">
            <a href="../index.html">
                <figure>
                    <img src="../assets/imgs/solaire-icon.png" alt="Icon do Solaire">
                </figure>
            </a>
            <nav>
                <ul>
                    <li>
                        <a href="historia.html">História do Jogo</a>
                    </li>
                    <li>
                        <a href="sobre.html">Sobre o Jogo</a>
                    </li>
                    <li>
                        <a href="cadastro.html">Cadastro</a>
                    </li>
                    <li>
                        <a href="login.html">Login</a>
                    </li>
                </ul>
            </nav>
        </header>
    `
}

if(headerHome != null){
    headerHome.innerHTML = `
        <header class="cor-primaria">
            <a href="../pages/home.html">
                <figure>
                    <img src="../assets/imgs/solaire-icon.png" alt="Icon do Solaire">
                </figure>
            </a>
            <nav>
                <ul>
                    <li>
                        <a href="../forum/desenvolvedor.html">Desenvolvedor</a>
                    </li>
                    <li>
                        <a href="../forum/forum.html">Fórum</a>
                    </li>
                    <li>
                        <a href="../pages/dashboard.html">Dashboard</a>
                    </li>
                </ul>
            </nav>

            <button onclick="window.location.href='../index.html'">
                <figure>
                    <h2>Saída</h2>
                    <img src="../assets/imgs/icon-sair.png" alt="Icon de Sair">
                </figure>
            </button>
        </header>
    `
}

if(footer != null){
    footer.innerHTML = `
        <footer class="cor-primaria">
            <h2>Todos os direitos reservados - © 2026 <a href="https://github.com/gustavoLimaAraujo">gustavoLimaAraujo</a></h2>
        </footer>
    `
}

if(modalForum != null){
    modalForum.innerHTML = `
    <section id="modal" class="section-modal" style="display: none;">
        <div class="section-text">
            <h2>Gostaria de fazer alguma alteração na sua mensagem?</h2>
            <p>Você pode editar a mensagem ou deletar a mensagem escolhida!</p>
        </div>
        <div class="options-button">
            <div class="action-buttons">
                <button onclick="confirmacaoDeletar()">Deletar Mensagem</button>
                <button onclick="abrirAtualizarMensagem()">Atualizar Mensagem</button>
            </div>

            <button class="clone-section-modal" id="clone-modal" onclick="fecharModal()">Fechar</button>
        </div>
    </section>
    `
};

if(modalAtualizer != null){
    modalAtualizer.innerHTML = `
        <section id="modal-atualizar" class="section-modal" style="display: none;">
            <div class="section-text">
                <h2>Insira o texto para atualizar a sua mensagem:</h2>
                <p>Escreva o seu texto abaixo para que sua mensagem seja atualizada: </p>
            </div>
            <input type="text" id="ipt_atualizar_mensagem" placeholder="Digite a mensagem que quer atualizar">

            <div class = "buttons-update">
                <button class="button-update" onclick="atualizarMensagem()">Atualizar</button>
                <button class="close-update" onclick="fecharAtualizarMensagem()">Fechar</button>
            </div>
        </section>
    `
};

if(modalDeletar != null){
    modalDeletar.innerHTML = `
        <section id="modal-deletar" class="section-modal" style="display: none;">
            <div class="section-text">
                <h2>Tem certeza de que deseja excluir esta mensagem?</h2>
                <p>Algum jogador pode sentir falta de sua mensagem... </p>
                <p>Você a perderá perde-la para todo o sempre... </p>
            </div>

            <div class = "buttons-update">
                <button class="button-update" onclick="deletarMensagem()">Deletar</button>
                <button class="close-update" onclick="fecharConfirmacaoDeletar()">Fechar</button>
            </div>
        </section>
    `
};

if(alerta != null){
    alerta.innerHTML += `
        <div class="alerta_erro">
            <div class="card_erro" id="cardErro">
                <span id="mensagem_erro"></span>
            </div>
        </div>
    `
}