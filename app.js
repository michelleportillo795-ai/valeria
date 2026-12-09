const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello World - valeria michelle portillo mena no.Control24040101');
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});