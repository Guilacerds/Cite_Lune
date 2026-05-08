// CADASTRO

function cadastrar(){

let nome = document.getElementById("nome").value;
let email = document.getElementById("email").value;
let senha = document.getElementById("senha").value;

let usuario = {
nome: nome,
email: email,
senha: senha
};

localStorage.setItem("usuario", JSON.stringify(usuario));

alert("Conta criada com sucesso");

window.location.href = "login.html";

}


// LOGIN

function login(){

let email = document.getElementById("email").value;
let senha = document.getElementById("senha").value;

let usuario = JSON.parse(localStorage.getItem("usuario"));

if(email === usuario.email && senha === usuario.senha){

localStorage.setItem("logado", "true");

window.location.href = "index.html";

}else{

alert("Email ou senha incorretos");

}

}


// VERIFICAR LOGIN

function estaLogado(){

return localStorage.getItem("logado") === "true";

}


// LOGOUT

function logout(){

localStorage.removeItem("logado");

window.location.href = "index.html";

}