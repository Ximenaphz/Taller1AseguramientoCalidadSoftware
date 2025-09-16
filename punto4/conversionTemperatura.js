function conversionTemperatura(tempCel){
    let fahrenheit = 0;
    fahrenheit = (tempCel*9/5) + 32;
    return fahrenheit;
}
module.exports = conversionTemperatura;