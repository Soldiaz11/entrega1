const nombre = prompt("Escribe aqui tu nombre:");
let edad = parseInt( prompt("Escribe aqui tu edad:"));
let altura = parseFloat(prompt("Escribe aqui tu altura:"));

console.log("nombre:" , nombre);
console.log("edad:" , edad);
console.log("Altura:", altura.toFixed(2));

console.log(typeof(altura));

//concatenacion:

alert("Hola me llamo " + nombre + " y tengo " + edad + " años");

//operaciones matematicas
//cuantos años voy a tener en 30 años?
let valor1 = 30
let resultado = edad + valor1

console.log("en 30 años voy a tener: ", resultado);
