function contarVocales(palabra){
    palabra = palabra.toLowerCase();
    palabra = palabra.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    let cont = 0;

    for(const letra of palabra){
        if("aeiou".includes(letra)){
            cont++;
        }
    }

    return cont;
}

module.exports = contarVocales;