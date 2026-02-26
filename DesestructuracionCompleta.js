function libro({titulo, autor:{nombre}, editorial:{nombre:editorial}}){
    console.log("Libro:", titulo, "Autor:", nombre, "Editorial:", editorial);
}

libro({
    titulo:"El amor en los tiempos del cólera",
    autor:{nombre:" Gabriel García Márquez"},
    editorial:{nombre:"Planeta"}
});