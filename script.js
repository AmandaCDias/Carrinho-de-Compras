
function adicionarAoCarrinho(nome, preco) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  const produtoExistente = carrinho.find(p => p.nome === nome);

  if (produtoExistente) {
    produtoExistente.quantidade++;
  } else {
    carrinho.push({ nome, preco, quantidade: 1 });
  }

  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  alert(`${nome} foi adicionado ao carrinho!`);
}


function carregarCarrinho() {
  const tabela = document.querySelector("#tabela-carrinho tbody");
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let totalGeral = 0;
  tabela.innerHTML = "";

  carrinho.forEach((p, index) => {
    const total = p.preco * p.quantidade;
    totalGeral += total;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.nome}</td>
      <td>R$ ${p.preco.toFixed(2)}</td>
      <td>${p.quantidade}</td>
      <td>R$ ${total.toFixed(2)}</td>
      <td><button onclick="removerItem(${index})">Remover</button></td>
    `;
    tabela.appendChild(tr);
  });

  document.getElementById("total-geral").textContent = `Total: R$ ${totalGeral.toFixed(2)}`;
}

function removerItem(index) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  carrinho.splice(index, 1);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  carregarCarrinho();
}

function finalizarCompra() {
  localStorage.removeItem("carrinho");
  alert("Compra finalizada com sucesso! 🌿");
  window.location.href = "index.html";
}


if (window.location.pathname.includes("carrinho.html")) {
  carregarCarrinho();
}
