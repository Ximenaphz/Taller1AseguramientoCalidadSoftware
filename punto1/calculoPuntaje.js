function calcularPuntaje(totPreguntas, correctas, incorrectas) {
    let puntaje = correctas * 10 - incorrectas * 2;
    if(totPreguntas === (correctas+incorrectas)) {  
        if (correctas > 0 && incorrectas === 0) {
            puntaje += 5;
    }
    }
    if (puntaje < 0){
        puntaje = 0
    }
    return puntaje;
}
module.exports = calcularPuntaje;