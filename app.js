const express = require('express');
const app = express();
const PORT = 3000;

// Servir archivos estáticos
app.use(express.static('public'));

// Endpoint
app.get('/api/saludo', (req, res) => {
    res.json({ mensaje: "Hola desde el servidor" });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});