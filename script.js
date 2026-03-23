//Ejemplo para navegador
function mostrarMensaje() {
  let texto = "¡Hola desde JavaScript!";
  document.getElementById("demo").textContent = texto;
}
//console.log("¡Hola desde JavaScript!");

// Comentario de una linea

// Comentario de varias lineas Comentario de varias lineas  Comentario de varias lineas
//  Comentario de varias lineas Comentario de varias lineas Comentario de varias lineas
//  Comentario de varias lineas Comentario de varias lineas

// VARIABLES

// var
var nombre = "Ana"; //se puede redeclarar y reasignar
var nombre = "Katia";

// let
let edad = 25;
edad = 26; // se puede reasignar PERO NO REDECLARAR

// const
const PI = 3.1416; // no se puede NI redeclarar NI reasignar

//  console.log("Nombre:", nombre);
//  console.log("Edad:", edad);
//  console.log("PI:", PI);

// ==========================

// TIPOS PRIMITIVOS

let texto = "Hola"; // string - variable es texto
let numero = 10; // number - variable es numero
let activo = true; // boolean - verdadero o falso
let vacio = null; // null - variable existe pero “aquí no hay nada todavia”
let gato; // undefined - variable existe pero no tiene valor asignado
//console.log(texto, numero, activo, vacio, gato);

// ==========================

// TIPADO DINÁMICO

let dato = "Hola"; // dato es un string
//console.log(typeof dato); // "string"

dato = 123; // ahora dato es un number
//console.log(typeof dato); // "number"

dato = true; // ahora dato es boolean
//console.log(typeof dato); // "boolean"

// ==========================

//TIPADO ESTATICO (TypeScript)
// TypeScript
//let edad: number = 25;
//edad = 26;   // OK
//edad = "25"; // Error: no se puede asignar string a number

// ==========================

// TEMPLATE LITERALS

let user = "Katia";
let mensaje = `Hola, ${user}`;

// console.log(mensaje);
// console.log("Hola, " + user);

// ==========================

// TYPEOF es un operador que devuelve siempre un cadena de texto (string) con el tipo de la variable.

console.log(typeof "Hola");
console.log(typeof 10);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);

/* 
==========================
Ejercicio práctico
==========================

1. Declara las siguientes variables:
   - nombre → string
   - edad → number
   - casado → boolean
   - hijos → null
   - mascota → undefined

2. Muestra en consola el valor y tipo de cada variable usando console.log y typeof.

3. Cambia el valor de 'edad' a un string y vuelve a mostrar su tipo.

Ejemplo de salida esperada:
Valor: Katia, Tipo: string
Valor: 25, Tipo: number
Valor: false, Tipo: boolean
Valor: null, Tipo: object
Valor: undefined, Tipo: undefined
Después de cambiar edad:
Valor: "25 años", Tipo: string
*/

let name = "Katia";
let age = 35;
let engaged = false;
let child = null;
let mascota;

console.log(`Valor: ${name}, Tipo: ${typeof name}`);
console.log(`Valor: ${age}, Tipo: ${typeof age}`);
console.log(`Valor: ${engaged}, Tipo: ${typeof engaged}`);
console.log(`Valor: ${child}, Tipo: ${typeof child}`);
console.log(`Valor: ${mascota}, Tipo: ${typeof mascota}`);

age = "25 años";
console.log(`Valor: ${age}, Tipo: ${typeof age}`);
