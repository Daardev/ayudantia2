/*
alert()
Abre una ventana modal con el mensaje. Modal significa que el visitante no puede interactuar con el resto de la página, presionar otros botones, etc.
*/
alert("Hola soy un alert");

/*
prompt: Muestra una ventana modal con un mensaje de texto, un campo de entrada para el visitante y los botones ok/cancelar
podemos pasarle 2 parametros (titulo, [opcional]), el valor opcional es parecido a un placeholder en HTML
*/
let edad = prompt("Cuántos años tienes?", 30)
console.log(`Tienes ${edad} años`);