const contarVocales = require("./contarVocales")

test ('Caso  de prueba hola', () => {
    expect(contarVocales('hola')).toBe(2)
})

test ('Caso  de prueba rhythm', () => {
    expect(contarVocales("rhythm")).toBe(0)
})

test ('Caso  de prueba Educación', () => {
    expect(contarVocales("Educación")).toBe(5)
})