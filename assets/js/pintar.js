/* 
- Cambiar el color de fondo del elemento al hacer clic.
- Recibir el elemento clickeado como argumento.
- Permitir pasar un color como parámetro (verde por defecto).
*/

//Funcion que recibe un elemento y un color opcional
function pintar(elemento, color = 'green') {
    elemento.style.backgroundColor = color;
}
//Selección del elemento del DOM
const ele = document.getElementById("ele1");
//Asignación del evento click al elemento y paso el color yellow
ele.addEventListener("click", function() {
    pintar(ele, 'yellow');
});