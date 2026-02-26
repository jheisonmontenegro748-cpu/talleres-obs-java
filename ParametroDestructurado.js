let persona={
    nombre:'paola',
    edad:20
}

function mostrarInfo({nombre, edad}){
    return `Nombre: ${nombre}, Edad: ${edad}`;
}

let personita=mostrarInfo(persona);

console.log(personita);

//¿Qué significa desestructurar en el parámetro?
//Desestructurar en el parámetro significa que se pueden extraer directamente las propiedades de un objeto pasado como argumento a una función, asignándolas a variables locales dentro de la función. 
//¿Qué ventaja tiene esta técnica?
//La ventaja de esta técnica es que permite acceder a las propiedades del objeto de manera más directa y concisa,
//  evitando la necesidad de escribir el nombre del objeto seguido de cada propiedad.
