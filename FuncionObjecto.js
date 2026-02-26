const persona = {
    nombre:"paola",
    edad:20,
    profesion:"Estudiante"
};

function mostrar(objeto){
    console.log(objeto.nombre, objeto.profesion, objeto.edad);
}

mostrar(persona);

//¿Por qué enviamos el objeto completo?
//Enviamos el objeto completo para tener acceso a todas sus propiedades dentro de la función, lo que nos permite trabajar con la información de manera más flexible y organizada.
//¿Qué ventaja tiene enviar objetos a funciones//
//Enviar objetos a funciones permite pasar múltiples valores relacionados de manera estructurada, lo que facilita la gestión de datos complejos y mejora la legibilidad del código. Además, al enviar un objeto, se pueden modificar sus propiedades dentro de la función, lo que puede ser útil para actualizar información sin necesidad de retornar un nuevo valor.

