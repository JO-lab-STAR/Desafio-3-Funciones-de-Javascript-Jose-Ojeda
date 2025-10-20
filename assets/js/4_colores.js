/*primera parte, cambiar color a negro al hacer clic en cada div*/

//Selecciono todos los divs dentro del contenedor//
const divs = document.querySelectorAll("#contenedor div");

//Recorro todos los divs y les cambio el color de fondo a negro al hacer clic//
divs.forEach(div => {
    div.addEventListener("click", () => {
        div.style.backgroundColor = "black";
    });
});


/* Segunda Parte, cambiar color del div #key según la tecla presionada y crear nuevos divs segun otras teclas */

//Variable global para guardar el color actual//
let colorGlobal = " ";

 // Hago referencia al div "key"
    const keyDiv = document.getElementById('key');

   // Escucho el evento keydown en el documento//
    document.addEventListener("keydown", (event) => {
        const tecla = event.key.toLowerCase(); // Convertir a minúscula//

        // Cambio el colorGlobal dependiendo de la tecla presionada
        if (tecla === 'a') {
            colorGlobal = 'pink';
            keyDiv.style.backgroundColor = colorGlobal;
        } else if (tecla === 's') {
            colorGlobal = 'orange';
            keyDiv.style.backgroundColor = colorGlobal;
        } else if (tecla === 'd') {
            colorGlobal = 'skyblue';
            keyDiv.style.backgroundColor = colorGlobal;
        }

        // Creo nuevos divs según q, w, e
        else if (tecla === 'q') {
            crearDiv('purple');
        } else if (tecla === 'w') {
            crearDiv('gray');
        } else if (tecla === 'e') {
            crearDiv('brown');
        }
    });

    // Aplico función para crear un nuevo div del color indicado
    function crearDiv(color) {
        const nuevoDiv = document.createElement('div');
        nuevoDiv.style.width = '200px';
        nuevoDiv.style.height = '200px';
        nuevoDiv.style.backgroundColor = color;
        nuevoDiv.style.border = '2px solid black';
        nuevoDiv.style.margin = '10px auto';
        document.body.appendChild(nuevoDiv);
    }
