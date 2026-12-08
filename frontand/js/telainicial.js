
const formulario = document.getElementById("loginForm");

const usuario = document.getElementById("usuario");

const senha = document.getElementById("senha");

const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nomeUsuario = usuario.value.trim();

    const senhaUsuario = senha.value;

    if (nomeUsuario === "" || senhaUsuario === "") {

        mensagem.textContent =
            "Preencha o usuário e a senha.";

        return;
    }

    mensagem.textContent = "Acesso realizado! Bem-vindo.";

    // Acessa o Dashboard
    window.location.href = "dashboard.html";

});

document.getElementById("esqueciSenha")
.addEventListener("click", function(event) {

    event.preventDefault();

    mensagem.textContent =
        "Procure o responsável pelo sistema para recuperar sua senha.";

});
