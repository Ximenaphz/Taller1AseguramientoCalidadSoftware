const conversionTemperatura = require('./conversionTemperatura')

test ('Caso  de prueba 1', () => {
    expect(conversionTemperatura(0)).toBe(32)
})

test ('Caso  de prueba 2', () => {
    expect(conversionTemperatura(100)).toBe(212)
})
test ('Caso  de prueba 3', () => {
    expect(conversionTemperatura(-40)).toBe(-40)
})