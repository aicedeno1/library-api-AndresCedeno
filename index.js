const express = require('express');
const { isValidBookCode, calculateFine } = require('./book');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Endpoint 1: Informacion basica de la Biblioteca
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Biblioteca Digital ESPE',
    estudiante: 'Andres Cedeño',
    nrc: '15456',
    correo: 'cedeno.andres@espe.edu.ec'
  });
});

// Endpoint 2: Consulta de libro por codigo
app.get('/book/:code', (req, res) => {
  const { code } = req.params;

  if (!isValidBookCode(code)) {
    return res.status(400).json({ error: 'Código de libro inválido' });
  }

  res.json({
    code,
    title: `Libro ${code}`,
    available: true
  });
});

// Endpoint 3: Calculo de multa por retraso
app.get('/fine', (req, res) => {
  const daysLateQuery = req.query.daysLate;

  if (daysLateQuery === undefined || daysLateQuery === null || daysLateQuery.trim() === '') {
    return res.status(400).json({ error: 'El parámetro daysLate es obligatorio' });
  }

  const daysLate = Number(daysLateQuery);

  if (Number.isNaN(daysLate) || daysLate < 0) {
    return res.status(400).json({ error: 'Los días de retraso deben ser un número no negativo' });
  }

  const fine = calculateFine(daysLate);

  res.json({
    daysLate,
    fine
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
  });
}

module.exports = app;
