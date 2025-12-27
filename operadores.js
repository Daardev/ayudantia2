/*
Resto%: El operador resto %, a pesar de su apariencia, no está relacionado con porcentajes
el resultado de a % b es el resto de la división entera de a por b
*/
console.log(5 % 2); // 1, es el resto de 5 dividido por 2
console.log(8 % 3); // 2, es el resto de 8 dividido por 3

/*
Exponenciación **: El operador exponenciación a ** b eleva a a la potencia de b
*/
console.log( 2 ** 2); //2 elevado a 2 = 4
console.log(2 ** 3)// 2 elevado a 3 = 8

/*
Concatenación de cadenas con el binario +:
Normalmente el operador + suma números
pero si se aplica el + binario a una cadena, los une(concatena);
*/
let s = "my" + "String";
console.log(s);//myString
console.log("1" + 2);// "12"
console.log(2 + 2 + "1")//41, primero suma los números y despues agrega la cadena, tranformando todo en un string

/**
 Asignación: Hay que tener en cuenta que una asiganción = también es un operador.
 cuando asignamos una variable, como x = 2 * 2 + 1, los cálculos se realizan primero y luevo se evalúa el =, almacenando el resultado en x.
 */
let x = 2 * 2 + 1;
console.log(x)//5

/**
 Asignaciones encadenadas: evalúan de derecha a izquierda. Primero, se evalú la expresión más a la derecha 2 + 2 y luego se asigana las variables de la izquierda: c, b y a. Al final, todas las variables comparten un solo valor.
 */
let a, b, c;

a = b = c = 2 + 2;

alert( a ); // 4
alert( b ); // 4
alert( c ); // 4

//Modificar en el lugar: a menudo necesitamos aplicar un operador a unma variable y guardar el nuevo resultado en esa misma variable
let n = 2;
n = n + 5;
n = n * 2;
console.log(n)
//podemos acortar lo anterior de la siguiente manera
let m = 2;
m += 5;
m *= 2;
console.log(m)

/*
Incremente/Decremento
Aumentar o disminuir un número en uno es una de las operaciones numéricas más comunes.
Incremento ++, aumenta su valor en 1
*/
let contador = 2;
contador++;//SUFIJO
console.log(contador)
//decremento -- decrementa una variable por 1
let contador2 = 2;
  contador2--;//SUFIJO
console.log(contador2);
