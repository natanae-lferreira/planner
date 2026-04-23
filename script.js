document.getElementById("sub").addEventListener("click", () => {
  newItem();
});

let lista = JSON.parse(localStorage.getItem("lista")) || [];
let itemSoma = lista.length

window.onload = function () {
    renderizarLista()
}

let manha = document.querySelector("#manha .itens")
let tarde = document.querySelector("#tarde .itens")
let noite = document.querySelector("#noite .itens") 




function newItem() {
  
  let textInput = document.getElementById("iten").value;
  let horaInput = document.getElementById("horario").value;
  if (!textInput || !horaInput) return
  let novoItem = {
    id: Date.now(),
    texto: textInput,
    hora: horaInput
  }

  lista.push(novoItem)
  save()

  renderizarLista()
}


function createElement(novoitem) {
    let newElementP = document.createElement("p");

  newElementP.setAttribute("id", novoitem.id);
  newElementP.setAttribute("class", "para");
  newElementP.innerHTML = `<div class="left">
    <input type="checkbox">
    <span>${novoitem.texto} (${novoitem.hora})</span>
  </div>
  <button onclick="deleteItem(${novoitem.id})" class="delete">&#10060</button>`

  if (novoitem.hora < "12:00") {
    manha.append(newElementP);
  } else if (novoitem.hora < "18:00") {
    tarde.append(newElementP);
  } else {
    noite.append(newElementP);
  }
}

function atualizarSecoes() {
    document.getElementById("manha").style.display = manha.children.length > 0 ? "block" : "none"
    document.getElementById("tarde").style.display = tarde.children.length > 0 ? "block" : "none"
    document.getElementById("noite").style.display = noite.children.length > 0 ? "block" : "none"
}

function save() {
    localStorage.setItem("lista", JSON.stringify(lista))
}

function deleteItem(id) {
    lista = lista.filter(item => item.id !== id)

    save()

    renderizarLista()
}

function renderizarLista() {
    manha.innerHTML= ""
    tarde.innerHTML = ""
    noite.innerHTML = ""

    lista.forEach(item => {
        createElement(item)
    });

    atualizarSecoes()
}