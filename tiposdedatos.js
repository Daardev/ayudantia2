/*
Number: Representa tanto números enteros como de punto flotante
También exiten valores númericos especiales, que tambien pertenecen a este tipo de datos: Infinity, -Infinity y NaN
*/
let numero1 = 1;
numero1 = 2;
console.log(numero1);
console.log("----------")
console.log(typeof NaN)
console.log("----------")
console.log(typeof Infinity)
console.log("----------")
console.log(typeof -Infinity)
console.log("----------")
console.log( 1 / 0) //Infinity
console.log(Infinity) //Infinity
console.log(-5 / 0)// -Infinity divir por cero con un número negativo
console.log(-1e1000)// -Infinity Excede el límite
//NaN representa un error de cálculo, es el resultado de una operaciíon matemática incorrecta o indefinida
console.log("no es un número" / 2)//NaN, tal división es errónea
//Cualquier operación sobre NaN devuelve NaN;
console.log(NaN + 1)//NaN
console.log(3 * NaN) //NaN
console.log("No soy un número" / 2 - 1) //NaN

/*
BigInt: En JavaScript, el tipo “number” no puede representar de forma segura valores enteros mayores que (2 elevado a 53 -1)
habrá un error de precisión, porque no todos los dígitos caben en el almacén fijo de 64-bit
*/
console.log(9007199254740991 + 1); // 9007199254740992
console.log(9007199254740991 + 2); // 9007199254740992
// la "n" al final significa que es un BigInt
const bigInt = 1234567890123456789012345678901234567890n;

//String: En Javascript es una cadena de caracteres y debe colocarse entre comillas //
let nombre = "Darwin";
let texto = 'Comillas simples también son validas';
let backTicks = `Podemos incrustar variables: ${nombre}`;
console.log(backTicks);

//Boolean: Tiene sólo dos valores posibles True o False
let edad = 12;
console.log(edad > 17 ? true : false);

/*
Null No pertenece a ninguno de los tipos anteriores
 Forma un tipo propio separado que contiende solo el valor de null
 null representa "nada", "vacio" o "valor desconocido"
*/
let usuario = null;
console.log(typeof usuario)

/*
Undefined: es un tipo propio al igual que null "valor no asignado"
si una variable es declarada, pero no asignada, entonces su valor es undefined
podemos asignar undefined a cualquier variable, pero normalmente usamos null para asignar un valor vacio
*/
let indefinida;
console.log(`Variable no definida: ${indefinida}`)

/*
Object y Symbol
Object se ocupa para almacenar colecciones de datos y entidades complejas
symbol se utiliza para crear identificadores únicos para los objetos
*/
//Hay que tener cuidado si ocupamos Symbol ya que si un id se repite, no arroja error
let unico = Symbol("identificador");
let unico2 = Symbol("identificador");
console.log(unico);