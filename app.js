// Array para almacenar los amigos
let amigos = [];

// Función para agregar amigos a la lista
function agregarAmigo() {
    const inputAmigo = document.getElementById('amigo');
    const nombre = inputAmigo.value.trim();
    
    if (nombre === '') {
        alert('Por favor, ingresa un nombre');
        return;
    }
    
    if (amigos.includes(nombre)) {
        alert('Este amigo ya está en la lista');
        return;
    }
    
    amigos.push(nombre);
    
    // Agregar el nombre a la lista visual
    const listaAmigos = document.getElementById('listaAmigos');
    const li = document.createElement('li');
    li.textContent = nombre;
    
    // Agregar botón para eliminar
    const botonEliminar = document.createElement('button');
    botonEliminar.textContent = '×';
    botonEliminar.className = 'button-delete';
    botonEliminar.onclick = () => {
        listaAmigos.removeChild(li);
        amigos = amigos.filter(amigo => amigo !== nombre);
    };
    
    li.appendChild(botonEliminar);
    listaAmigos.appendChild(li);
    
    // Limpiar el input
    inputAmigo.value = '';
}

// Función para sortear amigo secreto
function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Se necesitan al menos 2 amigos para realizar el sorteo');
        return;
    }
    
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoGanador = amigos[indiceAleatorio];
    
    // Mostrar el resultado
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; // Limpiar resultados anteriores
    
    const li = document.createElement('li');
    li.textContent = `¡${amigoGanador} es el amigo secreto!`;
    resultado.appendChild(li);
}

