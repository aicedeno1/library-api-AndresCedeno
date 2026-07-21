/**
 * Biblioteca Digital ESPE - Módulo de Libros y Multas
 * Autor: Andres Cedeño
 */

/**
 * Valida si el código de libro cumple con el formato AAA999 (3 letras seguidas de 3 dígitos).
 * @param {string} code - Código del libro a validar
 * @returns {boolean} True si es válido, false en caso contrario
 */
function isValidBookCode(code) {
  if (typeof code !== 'string') {
    return false;
  }
  const codeRegex = /^[A-Z]{3}\d{3}$/;
  return codeRegex.test(code);
}

/**
 * Calcula la multa por retraso en la devolución de un libro.
 * @param {number} daysLate - Días de retraso
 * @returns {number|null} Monto de la multa en dólares (0.50 por día) o null si es inválido
 */
function calculateFine(daysLate) {
  if (typeof daysLate !== 'number' || Number.isNaN(daysLate) || daysLate < 0) {
    return null;
  }
  return Number((daysLate * 0.5).toFixed(2));
}

module.exports = {
  isValidBookCode,
  calculateFine
};
