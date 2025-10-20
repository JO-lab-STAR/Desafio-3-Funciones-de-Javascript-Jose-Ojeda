//Version original (declaracion de funcion)
/* function example(a, b, c) {
    return a + b + c;
}
*/

//Version con funcion anonima (funcion de expresion)
const example = function (a, b, c) {
    return a + b + c;
};
console.log(example(1, 2, 3)); // 6