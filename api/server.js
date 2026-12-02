// API simple con Express: guarda un array de ideas EN MEMORIA (sin base de datos).
// Para iniciarla:  npm install   y luego   npm start
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors()); // permite que Angular (localhost:4200) llame a esta API
app.use(express.json()); // permite recibir JSON en el body

let siguienteId = 5;
const ideas = [
  { id: 1, titulo: 'Portafolio con identidad propia', descripcion: 'Un portafolio inmersivo y futurista, hecho con Angular, que refleje mi sello creativo.' },
  { id: 2, titulo: 'Madurez para más especies', descripcion: 'Llevar el análisis de madurez con visión artificial a otras plantas aromáticas.' },
  { id: 3, titulo: 'NEXXA-VIDA adaptativo', descripcion: 'Una experiencia de bienestar que se ajuste progresivamente a cada perfil.' },
  { id: 4, titulo: 'CODEQuest con más mundos', descripcion: 'Ampliar el videojuego con nuevos retos de programación y bases de datos.' },
];

// GET: devuelve el array completo
app.get('/ideas', (_req, res) => {
  res.json(ideas);
});

// POST: recibe JSON y agrega un elemento al array
app.post('/ideas', (req, res) => {
  const { titulo, descripcion } = req.body ?? {};

  if (!titulo || typeof titulo !== 'string') {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  const nueva = { id: siguienteId++, titulo: titulo.trim(), descripcion: String(descripcion ?? '').trim() };
  ideas.push(nueva);
  res.status(201).json(nueva);
});

const PUERTO = 3000;
app.listen(PUERTO, () => {
  console.log(`API de ideas lista en http://localhost:${PUERTO}`);
});
