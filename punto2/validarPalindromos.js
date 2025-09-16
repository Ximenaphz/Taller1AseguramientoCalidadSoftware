function validarPalindromo (palabra){

    if (typeof palabra !== "string"){
        throw new Error ("Debe de ser una palabra")
    }

    palabra = palabra.toLowerCase();

    const palabrareves = palabra.split("").reverse().join("");

    if (palabra === palabrareves){
        return true;
    }
    else{
        return false;
    }
}

module.exports = validarPalindromo