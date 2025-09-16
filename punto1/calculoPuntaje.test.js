const calcularPuntaje = require('./calculoPuntaje')

test('Jugador con 3 correctas y 2 incorrectas (26)', () => {
    expect(calcularPuntaje(5,3,2)).toBe(26)
})

test('Jugador con todas correctas', () => {
    expect(calcularPuntaje(3,3,0)).toBe(35)
})
test('Jugador con todas incorrectas', () => {
    expect(calcularPuntaje(3,0,3)).toBe(0)
})
test('Jugador sin respuestas', () => {
    expect(calcularPuntaje(5,0,0)).toBe(0)
})
test('Caso Borde: 1 correcta y nada más', () => {
    expect(calcularPuntaje(5,1,0)).toBe(10)
})
