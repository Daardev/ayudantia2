let mensaje; // definimos el nombre de la variable
mensaje = "Hola Mundo";// Mensaje almacena la cadena "Hola mundo" en la variable llamada mensaje
console.log(mensaje)//mostramos el contenido de la variable

let api = "https://pokeapi.co/api/v2/";//Podemos definir el nombre y asignar un valor
console.log(api);//mostramos el contenidod de la variable

let user = "Darwin", age = 30; mensaje = "asignamos este valor a mensaje"//Podemos declarar multiples variables en una sola linea
console.log(user, age, mensaje);

let hola;
hola = mensaje;
console.log(hola);

//let declaracion = "unica";
//let declaracion = "error";
//Declarar un variable repetida lanza un error


/*
Nombremiento de variables
El nombre únicamente puede incluir letras, dígitos, o los símbolos $ y _
Se suele usar el estilo camelCase
*/
/*
Capitacización:
Es una convención de escritura
camelCase: primera en minúscula, siguiente palabra en mayúiscula inicial (variables, funciones, métodos, propiedades)
PascalCase: Cada Palabra Comienza Con Mayúscula (Clases, Constructores, Componentes en REACT);
UPPER_CASE_SNAKE_CASE: Todas las letras mayúsculas separadas por guiones bajos (Constantes, valores de configuración)
*/

let $ = 1;//Valido
let _ = 2;//valido
console.log($ + _);//3

//let 1a; //no puede iniciar con un digito
//let my-name; //los guiones "-" no son permiitidos en nombres

let manzana;
let MANZANA;
//VARIABLES DISTINTAS

//let function = 1;
//let return = 3;
//Nombres reservados del lenguaje


/* ----- Constantes ----- */
//No pueden ser alteradas. Al intentarlo causa un error
//UPPER_CASE_SNAKE_CASE
const ID = 12543000;
const DIGITO_VERIFICADOR = "K";

console.log(ID = "error")

console.log(ID)
