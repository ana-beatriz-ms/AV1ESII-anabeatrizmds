const { calcularPotencia, encontrarMaiorValor, encontrarMenorValor, calcularRaizQuadrada } = require('../index');

test('Retorna o resultado de uma potência entre dois números', () => {
    expect(calcularPotencia(2, 3)).toBe(8);
});

test('Retorna o maior valor de dois números', () => {
    expect(encontrarMaiorValor(15, 42)).toBe(42);
});

test('Retorna o menor valor de dois números', () => {
    expect(encontrarMenorValor(15, 42)).toBe(15);
});

test('Retorna a raiz quadrada de um número', () => {
    expect(calcularRaizQuadrada(81)).toBe(9);
});