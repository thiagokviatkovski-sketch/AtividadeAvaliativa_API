const botao = document.getElementById("botao");
const nome = document.querySelector("#name");
const nomeUsuario = document.querySelector("#username");
const email = document.querySelector("#email");
const telefone = document.querySelector("#phone");
const website = document.querySelector("#site");

botao.addEventListener("click", consultarProfissional);

async function consultarProfissional() {
    const resposta = await fetch("https://jsonplaceholder.typicode.com/users/1");

    if (!resposta.ok) {
        alert("Deu erro");
        return;
    }

    const usuario = await resposta.json();

    nome.textContent = usuario.name;
    nomeUsuario.textContent = usuario.username;
    email.textContent = usuario.email;
    telefone.textContent = usuario.phone;
    website.textContent = usuario.website;
}