const validarPalindromo = require('./validarPalindromos')

test(' Caso  de prueba OSO', () => { 
    expect(validarPalindromo('oso')).toBe(true)
 })

 test(' Caso  de prueba casa', () => { 
    expect(validarPalindromo('casa')).toBe(false)
 })

 test(' Caso  de prueba cadena vacía', () => { 
    expect(validarPalindromo('')).toBe(true)
 })
 test(' Caso  de prueba Ana', () => { 
    expect(validarPalindromo('Ana')).toBe(true)
 })
 test(' Caso  de prueba x', () => { 
    expect(validarPalindromo('ALOHA')).toBe(false)
 })
 