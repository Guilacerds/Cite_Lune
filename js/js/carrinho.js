function adicionarCarrinho(){

if(!estaLogado()){

alert("Faça login para adicionar ao carrinho");

window.location.href = "login.html";

return;

}

let produto = {
nome: localStorage.getItem("produtoNome"),
preco: localStorage.getItem("produtoPreco"),
imagem: localStorage.getItem("produtoImagem")
};

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

carrinho.push(produto);

localStorage.setItem("carrinho", JSON.stringify(carrinho));

alert("Produto adicionado ao carrinho");

}