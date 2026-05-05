// Seleciona o formulário de contato
const formulario = document.getElementById("formContato");
const mensagemRetorno = document.getElementById("mensagemRetorno");

// Função para validar o formato do e-mail
function validarEmail(email) {
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return padraoEmail.test(email);
}

// Evento de envio do formulário
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Verifica se todos os campos foram preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        mensagemRetorno.textContent = "Por favor, preencha todos os campos.";
        mensagemRetorno.style.color = "red";
        return;
    }

    // Verifica se o e-mail possui formato válido
    if (!validarEmail(email)) {
        mensagemRetorno.textContent = "Por favor, digite um e-mail válido.";
        mensagemRetorno.style.color = "red";
        return;
    }

    // Simulação de envio do formulário
    mensagemRetorno.textContent = "Mensagem enviada com sucesso!";
    mensagemRetorno.style.color = "green";

    formulario.reset();
});