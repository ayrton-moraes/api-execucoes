const express = require('express');
const cors = require('cors');
const execucoesRoutes = require('./routes/execucoes.routes');


const app = express();


app.use(cors());
app.use(express.json());


app.use('/', execucoesRoutes);


module.exports = app;