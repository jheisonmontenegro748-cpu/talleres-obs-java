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

const copiaCarro = Object.assign({}, carro);

//¿Cómo se modifica una propiedad?
//Se modifica una propiedad accediendo a ella mediante la notación de punto y asignándole un nuevo valor. 
// Por ejemplo, para modificar el nombre del propietario del carro, se puede hacer así: carro.propietario.nombre = "nuevo nombre";.
//¿Qué diferencia hay entre modificar y copiar un objeto como harías la copia sin spread investiga?//
//Modificar un objeto significa cambiar sus propiedades directamente, 
// mientras que copiar un objeto implica crear una nueva instancia del objeto con las mismas propiedades.
//  Sin spread, se puede copiar un objeto utilizando Object.assign() o creando un nuevo objeto y asignando las propiedades manualmente. Por ejemplo:


