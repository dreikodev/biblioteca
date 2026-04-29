function agregarLibro() {
  let titulo = document.getElementById("titulo").value;
  let autor = document.getElementById("autor").value;
  let genero = document.getElementById("genero").value;
  let imagen = document.getElementById("imagen").value;

  if (titulo === "" || autor === "" || imagen === "") {
    alert("Completa los campos");
    return;
  }

  let lista = document.getElementById("listaLibros");

  let card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h4>${titulo}</h4>
  <p>Autor: ${autor}</p>
  <p>Género: ${genero}</p>
  <img src="${imagen}" alt="${titulo}">
  <button onclick="editar(this)">Editar</button>
  <button onclick="eliminar(this)">Eliminar</button>
  `;

  lista.appendChild(card);

  // limpiar inputs
  document.getElementById("titulo").value = "";
  document.getElementById("autor").value = "";
  document.getElementById("genero").value = "";
  document.getElementById("imagen").value = "";
}

function eliminar(btn) {
  let confirmacion = confirm("¿Seguro que quieres eliminar este libro?");

  if (confirmacion) {
    btn.parentElement.remove();
  }
}

function editar(btn) {

  let card = btn.parentElement;

  let tituloActual = card.querySelector("h4").innerText;
  let autorActual = card.querySelectorAll("p")[0].innerText.replace("Autor: ", "");

  let nuevoTitulo = prompt("Editar título:", tituloActual);
  let nuevoAutor = prompt("Editar autor:", autorActual);

  if (nuevoTitulo !== null && nuevoTitulo !== "") {
    card.querySelector("h4").innerText = nuevoTitulo;
  }

  if (nuevoAutor !== null && nuevoAutor !== "") {
    card.querySelectorAll("p")[0].innerText = "Autor: " + nuevoAutor;
  }
}