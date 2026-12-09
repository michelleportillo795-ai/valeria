const express = require('express');

const app = express();

const port = process.env.Port || 3000;
app.listen(Port, ()=>{
    console.log('Servidor corriendo en puerto ${PORT}');
})

app.get('/', (req, res) => {
    res.send('Hello World - valeria michelle portillo mena no.Control24040101');
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});