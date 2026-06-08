const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    let mensagem = "";

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const idade = document.getElementById("idade").value;

    const erro = document.getElementById("erro");

    if (nome === "") {
        mensagem += "O nome não pode estar vazio.";
    }

    if (!email.includes("@")) {
        mensagem += "O email deve conter @.";
    }

    if (idade <= 0) {
        mensagem += "A idade deve ser maior que 0.";
    }

    if (mensagem !== "") {
        event.preventDefault();
        erro.textContent = mensagem;
    }
});