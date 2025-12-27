/*
Conversión a String
La conversión a string ocurre cuando necesitamos la representación textual de un valor.
*/
let value = true;
alert(typeof value); // boolean

value = String(value); // ahora value es el string "true"
alert(typeof value); // string

/*
Conversión a número
La conversión numérica ocurre automáticamente en funciones matemáticas y expresiones.
Por ejemplo, cuando se aplica la división / a valores no numéricos:
*/
console.log(("6" + "3"));//concatena
console.log("3" - "3")//convierte a número

let str = "123";
alert(typeof str); // string

let num = Number(str); // se convierte en 123

alert(typeof num); // number

/*
Conversión Booleana
Ocurre en operaciones lógicas, pero también puede realizarse de forma explícita llamando a la función Boolean(value)

Las reglas de conversión:
Los valores que son intuitivamente “vacíos”, como 0, "", null, undefined, y NaN, se convierten en false.
Otros valores se convierten en true.
*/
console.log(Boolean(1))//true
console.log(Boolean(0))//False
console.log("Hola"); //true
console.log("")//false