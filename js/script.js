// ===== IR PARA PÁGINA DE PRODUTO =====
function verProduto(nome, preco, imagem){

  const produto = {
    nome: nome,
    preco: preco,
    imagem: imagem
  };

  // salva no navegador
  localStorage.setItem("produtoSelecionado", JSON.stringify(produto));

  // redireciona
  window.location.href = "produto.html";
}


// ===== CARREGAR NA PÁGINA DE DETALHES =====
window.onload = function(){

  if(window.location.pathname.includes("produto.html")){

    const produto = JSON.parse(localStorage.getItem("produtoSelecionado"));

    if(produto){
      document.getElementById("produtoNome").innerText = produto.nome;
      document.getElementById("produtoPreco").innerText = "R$ " + produto.preco;
      document.getElementById("produtoImagem").src = produto.imagem;
    }

  }

}


// ===== CARREGAR DADOS NA PÁGINA DO PRODUTO =====
window.addEventListener("DOMContentLoaded", function(){

  if(window.location.pathname.includes("produto.html")){

    const produto = JSON.parse(localStorage.getItem("produtoSelecionado"));

    if(produto){

      const nome = document.getElementById("produtoNome");
      const preco = document.getElementById("produtoPreco");
      const imagem = document.getElementById("produtoImagem");

      if(nome) nome.innerText = produto.nome;

      if(preco){
        preco.innerText = "R$ " + Number(produto.preco).toFixed(2).replace(".", ",");
      }

      if(imagem) imagem.src = produto.imagem;

    }

  }

});


// ===== BOTÃO COMPRAR NA PÁGINA DO PRODUTO =====
function comprarProduto(){

  const produto = JSON.parse(localStorage.getItem("produtoSelecionado"));

  if(produto){

    localStorage.setItem("produto", produto.nome);
    localStorage.setItem("preco", produto.preco);

    window.location.href = "checkout.html";

  }

}


// ===== FINALIZAR PEDIDO (CHECKOUT) =====
function finalizarPedido(){

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const endereco = document.getElementById("endereco").value;
  const numero = document.getElementById("numero").value;

  if(!nome || !email || !endereco || !numero){
    alert("Preencha todos os campos!");
    return;
  }

  const pedido = {

    produto: localStorage.getItem("produto"),
    preco: localStorage.getItem("preco"),

    cliente: {
      nome: nome,
      email: email,
      endereco: endereco,
      numero: numero
    }

  };

  localStorage.setItem("pedido", JSON.stringify(pedido));

  alert("Pedido confirmado com sucesso!");

  // limpa dados depois da compra
  localStorage.removeItem("produto");
  localStorage.removeItem("preco");
  localStorage.removeItem("produtoSelecionado");

}