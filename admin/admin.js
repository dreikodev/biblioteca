function agregarLibro() {
  let titulo = document.getElementById("titulo").value;
  let autor = document.getElementById("autor").value;
  let genero = document.getElementById("genero").value;

  if (titulo === "" || autor === "") {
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
    <img src="../img/default.png" alt="libro">
    <button onclick="eliminar(this)">Eliminar</button>
  `;

  lista.appendChild(card);

  // limpiar inputs
  document.getElementById("titulo").value = "";
  document.getElementById("autor").value = "";
  document.getElementById("genero").value = "";
}

function eliminar(btn) {
  let confirmacion = confirm("¿Seguro que quieres eliminar este libro?");

  if (confirmacion) {
    btn.parentElement.remove();
  }
}