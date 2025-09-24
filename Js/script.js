
let titulo = window.document.getElementById("titulo")
let paragrafos = document.getElementsByClassName("texto")
let itens = document.getElementsByTagName("p")
let textEntrada = document.querySelector("#entrada")
let lista = document.querySelector("#lista")
let contadores = document.getElementById("contadores")

function atualizarContadores() {
  const total = lista.querySelectorAll("li").length;
  const comprados = lista.querySelectorAll("li.concluida").length;
  const faltam = total - comprados;
  contadores.innerHTML = `Itens comprados: <b>${comprados}</b> | Faltam comprar: <b>${faltam}</b>`;
}

titulo.innerHTML = " CARRINHO DE COMPRAS "

paragrafos[0].style.color = "red"
itens[1].classList.add("destaque")

document.getElementById("btnAdicionar").addEventListener("click", function () {
  console.log("cliquei")
  if (textEntrada.value.trim() !== "") {
    let li = document.createElement("li")
    li.innerText = textEntrada.value

    li.addEventListener("click", function () {
      li.classList.toggle("concluida")
      atualizarContadores();
    })
      let btnRemover = document.createElement("span")
      btnRemover.innerHTML = " Excluir "
      btnRemover.classList.add("btnRemover")

      btnRemover.addEventListener("click", (event) => {
      event.stopPropagation();
  li.remove();
  atualizarContadores();
    })

    lista.appendChild(li)
    li.appendChild(btnRemover)

  textEntrada.value = ""
  atualizarContadores();
  }
})

document.getElementById("btnLimpar").addEventListener("click", function () {
  while (lista.firstChild) {
    lista.removeChild(lista.firstChild);
  }
  atualizarContadores();
})

// Inicializa contadores ao carregar
atualizarContadores();
