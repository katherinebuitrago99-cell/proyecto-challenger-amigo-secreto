// Lista donde se guardarán los amigos
let amigos = [];

// Función para añadir un amigo
function agregarAmigo() {
  const input = document.querySelector("input");
  const nombre = input.value.trim();

  // Validaciones
  if (nombre === "") {
    alert("Por favor escribe un nombre");
    return;
  }

  if (amigos.length >= 5) {
    alert("Solo puedes agregar 5 amigos");
    input.value = "";
    return;
  }

  amigos.push(nombre);
  input.value = ""; // limpiar input

  mostrarAmigos();
}

// Función para mostrar los amigos añadidos en pantalla
function mostrarAmigos() {
  let lista = document.getElementById("listaAmigos");

  // Si no existe, lo creamos
  if (!lista) {
    lista = document.createElement("ul");
    lista.id = "listaAmigos";
    document.querySelector("body").appendChild(lista);
  }

  lista.innerHTML = "";

  amigos.forEach((amigo) => {
    const li = document.createElement("li");
    li.textContent = amigo;
    lista.appendChild(li);
  });
}

// Función para sortear un amigo al azar
function sortearAmigo() {
  if (amigos.length < 5) {
    alert("Debes agregar 5 amigos antes de sortear");
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const amigoSorteado = amigos[indice];

  alert("🎉 El amigo secreto es: " + amigoSorteado);
}
