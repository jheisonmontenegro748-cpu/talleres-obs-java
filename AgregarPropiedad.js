const persona = {
    nombre: "Paola",
    edad: 20,
    profesion: "Aprendiz"
};

console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.profesion);

persona.telefono = "3142367865";
console.log(persona.telefono);


//¿Cómo se agrega una nueva propiedad a un objeto?//
//Se puede agregar una nueva propiedad a un objeto utilizando la notación de punto .
// En el ejemplo, se agrega la propiedad "telefono" al objeto "persona" con el valor "3142367865" utilizando la notación de punto.
//¿Se puede modificar un objeto declarado con const? Explica.//
//Sí, se puede modificar un objeto declarado con const. 
// La declaración con const significa que la variable no puede ser reasignada a un nuevo valor, 
// pero las propiedades del objeto pueden ser modificadas. En el ejemplo, aunque "persona" es 
// declarado como const, se puede agregar la propiedad "telefono" sin problemas. Sin embargo, 
// no se podría hacer algo como persona = {nombre: "Nuevo Nombre"} porque eso intentaría reasignar 
// la variable "persona" a un nuevo objeto, lo cual no está permitido con const.
