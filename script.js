// Selección de elementos
const input = document.getElementById('itemInput');
const btnAdd = document.getElementById('btnAdd');
const listaUI = document.getElementById('listaTareas');

let items = [];

// Escuchar el clic del botón
btnAdd.addEventListener('click', () => {
    const texto = input.value.trim();
    if (texto !== "") {
        items.push(texto);
        input.value = "";
        renderizarLista();
    }
});

// Función para dibujar la lista en pantalla
function renderizarLista() {
    listaUI.innerHTML = "";
    
    items.forEach((item, indice) => {
        const li = document.createElement('li');
        
        li.innerHTML = `
            <span>${item}</span>
            <div>
                <button class="btn-edit" onclick="editarItem(${indice})">Editar</button>
                <button class="btn-delete" onclick="borrarItem(${indice})">Borrar</button>
            </div>
        `;
        listaUI.appendChild(li);
    });
}

// Funciones globales para que el onclick del HTML las encuentre
window.borrarItem = function(indice) {
    items.splice(indice, 1);
    renderizarLista();
};

window.editarItem = function(indice) {
    const nuevoTexto = prompt("Edita tu nota:", items[indice]);
    if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
        items[indice] = nuevoTexto.trim();
        renderizarLista();
    }
};