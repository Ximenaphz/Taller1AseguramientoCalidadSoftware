const calcularPromedio = require('./calcularPromedio')

test (' Caso  de prueba 1', () => {
    expect(calcularPromedio([3,4,5])).toBe(4)
})

test (' Caso  de prueba 2', () => {
    expect(calcularPromedio([10])).toBe(10)
})

test (' Caso  de prueba 3', () => {
    expect(calcularPromedio([])).toBe(0)
})

test (' Caso  de prueba 4', () => {
    expect(calcularPromedio([2.5,3.5])).toBe(3)
})