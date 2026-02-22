// funcion para calcular el nuevo marcador teniendo en cuenta la puntuación actual.
const calcularNuevoMarcador = (marcadorActual, puntosASumar) => {
    return marcadorActual + puntosASumar;
};

module.exports = { calcularNuevoMarcador };