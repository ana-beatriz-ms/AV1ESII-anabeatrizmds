
function calcularPotencia(base, expoente) {
    return Math.pow(base, expoente);
}

function encontrarMaiorValor(num1, num2) {
    return Math.max(num1, num2);
}

function encontrarMenorValor(num1, num2) {
    return Math.min(num1, num2);
}

function calcularRaizQuadrada(numero) {
    return Math.sqrt(numero);
}

module.exports = { calcularPotencia, encontrarMaiorValor, encontrarMenorValor, calcularRaizQuadrada };
