function calcularPromedio(notas){
    let promedio = 0, suma = 0;
    for (let i = 0; i < notas.length; i++){
        suma += notas[i];
    }
    promedio = suma / notas.length;
    if (notas.length === 0){
        promedio = 0;
    }
    return promedio;
}

module.exports = calcularPromedio;