//BASICO JS
//BLOQUE 1
//Ejercicio 1
console.log("EJERCICIO 1");
let nombre;
nombre = "Erik";
console.log(nombre);

//Ejercicio 2
console.log("EJERCICIO 2");
let num1;
let num2;
num1 = 2;
num2 = 2;
console.log("El resultado de la suma es", num1 + num2);

//Ejercicio 3
console.log("EJERCICIO 3");
let esVerdadero = true;
console.log(esVerdadero);

//Ejercicio 4
console.log("EJERCICIO 4");
let numero = 2;
console.log(numero);
numero = 4;
console.log(numero);

//Ejercicio 5
console.log("EJERCICIO 5");
let perro = "Perro";
console.log(typeof perro);

//BLOQUE 2
//Ejercicio 6
console.log("EJERCICIO 6");
let numero1 = prompt("Ingresa el primer numero");
let numero2 = prompt("Ingresa el segundo numero");
if (numero1 > numero2) {
  console.log("El numero 1 es mayor");
} else {
  console.log("El numero 2 es mayor");
}

//Ejercicio 7
console.log("EJERCICIO 7");
let edad = prompt("Ingrese su edad");
if (edad > 18) {
  console.log("Sos mayor");
} else {
  console.log("No sos mayor");
}

//Ejercicio 8
console.log("EJERCICIO 8");
let dia = prompt("Ingrese un dia de la semana");
if (dia == "domingo" || dia == "sabado") {
  console.log("Es finde semana");
} else {
  console.log("Es dia laboral");
}

//Ejercicio 9
console.log("EJERCICIO 9");
let n1 = Number(prompt("ingrese el primer numero"));
let n2 = Number(prompt("ingrese el segundo numero"));
let operador = prompt("Ingrese la operacion que quiere hacer + - * /");
if (operador == "+") {
  console.log("La suma es ", n1 + n2);
} else if (operador == "-") {
  console.log("La resta es", n1 - n2);
} else if (operador == "*") {
  console.log("La multiplicacion es", n1 * n2);
} else if (operador == "/") {
  console.log("La division es", n1 / n2);
} else {
  console.log("Ese operador no existe");
}

//BLOQUE 3
//Ejercicio 10
console.log("EJERCICIO 10");
function saludar6() {
  console.log("HOLA MUNDO");
}

saludar6();

//Ejercicio11
console.log("EJERCICIO 11");

function suma(a, b) {
  return a + b;
}
let resultado = suma(2, 2);
console.log(resultado);

//Ejercicio 12
console.log("EJERCICIO 12");

function saludoPersonalizado(nombre) {
  console.log("Hola ", nombre);
}
saludoPersonalizado("Erik");

//Ejercicio 13
console.log("EJERCICIO 13");

let saludo = "Erik";
let saludar = (saludo) => "Hola " + saludo;

console.log(saludar(saludo));

//BLOQUE 4
//Ejercicio 14
console.log("EJERCICIO 14");
let frutas = ["manzana", "banana", "naranja", "pera", "uva"];
for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}

//Ejercicio 15
console.log("EJERCICIO 15");
let suma2 = 0;
let num5 = [1, 2, 2, 3, 1];
for (let i = 0; i < frutas.length; i++) {
  suma2 += num5[i];
}
console.log("La suma de la array es ", suma2);

//Ejercicio 16
console.log("EJERCICIO 16");
let numeroTabla = Number(
  prompt("Ingresa un número para ver su tabla de multiplicar")
);
for (let i = 1; i <= 10; i++) {
  console.log(numeroTabla + " x " + i + " = " + numeroTabla * i);
}
//Ejericicio 17
console.log("EJERCICIO 17");

let contador = 1;
while (contador <= 10) {
  console.log(contador);
  contador++;
}

//BLOQUE 5
//Ejercicio 19
let persona = {
  nombre: "Erik",
  edad: 25,
  ciudad: "SMA",
};

console.log(persona);

//Ejercicio 20
console.log(persona["nombre"]);

//Ejercicio 21
let personas = [
  { nombre: "Erik", edad: 25, ciudad: "SMA" },
  { nombre: "Lucía", edad: 30, ciudad: "Córdoba" },
  { nombre: "Mateo", edad: 22, ciudad: "Rosario" },
];

for (let i = 0; i < personas.length; i++) {
  console.log("Nombre: " + personas[i].nombre);
}

//Ejercicio 22
function presentarPersona(persona) {
  console.log(
    "Hola, soy " + persona.nombre + " y tengo " + persona.edad + " años"
  );
}
presentarPersona(persona);
