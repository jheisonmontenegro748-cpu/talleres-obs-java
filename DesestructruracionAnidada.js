const carro = {
    propietario:{
                nombre:"Mariajose",
                edad:18
    }
};

const { propietario:{ nombre, edad } } = carro;

console.log(nombre, edad);


//¿Por qué se usan llaves dentro de llaves?//
//Se usan llaves dentro de llaves para acceder a propiedades anidadas dentro de un objeto. 
//¿Qué significa el anidamiento en desestructuración?//
//El anidamiento en desestructuración se refiere a la capacidad de extraer valores de objetos que contienen otros objetos como propiedades, 
// permitiendo acceder a niveles más profundos de la estructura del objeto de manera directa.
