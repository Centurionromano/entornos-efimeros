const express = require('express');
const app = express();

// Render asignará el puerto dinámicamente en la nube, 
// o usará el 3000 si lo pruebas en tu computadora.
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('¡Hola! Esta es una aplicación de prueba desplegada exitosamente en Render para la tarea de entornos efímeros.');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});