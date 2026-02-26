const carro={
    marca:"BMW",
    modelo:"5series",
}

console.log(carro)
const {marca,modelo}=carro;
console.log(marca);
console.log(modelo);
carro.propietario = { 
    nombre: "yina", 
    edad: 20 };
console.log(carro.propietario.nombre, carro.propietario.edad);


//¿Qué pasa si el nombre de la variable no coincide con la propiedad?
//Si el nombre de la variable no coincide con la propiedad, se puede asignar un nuevo nombre a la variable utilizando la sintaxis de desestructuración.
//¿Es obligatorio usar el mismo nombre?
//no es obligatorio usar el mismo nombre. 
// Se puede asignar un nuevo nombre a la variable durante la desestructuración.