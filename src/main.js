let botonesData = {};

// Cargar los datos del JSON
fetch("/codigos.json")
  .then(response => response.json())
  .then(data => {
    botonesData = data;
    console.log("JSON cargado");
  })
  .catch(err => console.error("Error al cargar JSON", err));


// Función  para copiar HTML y CSS
function copiarCodigo(nombreBoton) {
  if (!botonesData[nombreBoton]) {
    alert("El botón no existe en el JSON");
    return;
  }

  const codigo =`/* HTML */\n${botonesData[nombreBoton].html}\n\n/* CSS */\n${botonesData[nombreBoton].css}`;

  navigator.clipboard.writeText(codigo)
    .then(() => alert("Código HTML + CSS copiado ✔"))
    .catch(() => alert("Error al copiar codigo"));
}

//MODAL
document.querySelector(".open-modal").addEventListener("click", () => {
  document.getElementById("modal").classList.add("active");
});

document.querySelector(".close-modal").addEventListener("click", () => {
  document.getElementById("modal").classList.remove("active");
});


