const request = require('supertest');
const { calculateFine, isValidBookCode } = require('./book');
const app = require('./index');

describe('Pruebas unitarias para book.js', () => {
  describe('calculateFine()', () => {
    test('debe realizar el cálculo correcto de la multa para días positivos', () => {
      expect(calculateFine(5)).toBe(2.50);
      expect(calculateFine(10)).toBe(5.00);
      expect(calculateFine(1)).toBe(0.50);
    });

    test('debe retornar 0 para cero días de retraso', () => {
      expect(calculateFine(0)).toBe(0.00);
    });

    test('debe retornar null para número negativo o no válido', () => {
      expect(calculateFine(-1)).toBeNull();
      expect(calculateFine(-5)).toBeNull();
      expect(calculateFine('invalid')).toBeNull();
      expect(calculateFine(NaN)).toBeNull();
    });
  });

  describe('isValidBookCode()', () => {
    test('debe retornar true para un código válido (formato AAA999)', () => {
      expect(isValidBookCode('CED101')).toBe(true);
      expect(isValidBookCode('CAS101')).toBe(true);
      expect(isValidBookCode('ABC999')).toBe(true);
    });

    test('debe retornar false para un código inválido', () => {
      expect(isValidBookCode('INVALID')).toBe(false);
      expect(isValidBookCode('123CED')).toBe(false);
      expect(isValidBookCode('ced101')).toBe(false);
      expect(isValidBookCode('CED1012')).toBe(false);
      expect(isValidBookCode(123456)).toBe(false);
    });

    test('debe retornar false para un código vacío', () => {
      expect(isValidBookCode('')).toBe(false);
    });
  });
});

describe('Pruebas de integración para los Endpoints de la API', () => {
  test('GET / debe responder con la información básica del estudiante', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      mensaje: 'Biblioteca Digital ESPE',
      estudiante: 'Andres Cedeño',
      nrc: '10730',
      correo: 'cedeno.andres@espe.edu.ec'
    });
  });

  test('GET /book/:code debe responder 200 y datos del libro si el código es válido', async () => {
    const response = await request(app).get('/book/CED101');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      code: 'CED101',
      title: 'Libro CED101',
      available: true
    });
  });

  test('GET /book/:code debe responder 400 si el código es inválido', async () => {
    const response = await request(app).get('/book/INVALID');
    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  test('GET /fine debe responder 200 y el cálculo correcto cuando daysLate es válido', async () => {
    const response = await request(app).get('/fine?daysLate=5');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      daysLate: 5,
      fine: 2.50
    });
  });

  test('GET /fine debe responder 400 si daysLate es negativo', async () => {
    const response = await request(app).get('/fine?daysLate=-5');
    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  test('GET /fine debe responder 400 si daysLate falta o es no numérico', async () => {
    const resMissing = await request(app).get('/fine');
    expect(resMissing.statusCode).toBe(400);

    const resNaN = await request(app).get('/fine?daysLate=abc');
    expect(resNaN.statusCode).toBe(400);
  });
});
