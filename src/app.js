const express = require('express')
const cors = require('cors')
const sequelize = require('./config/database');

sequelize.sync()
    .then(() => console.log('Base de datos conectada'))
    .catch(err => console.log(err));

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Biblioteca funcionando')
});

module.exports = app;