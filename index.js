const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Bem-Vindo Ao Nosso Site!');
});

app.get('/sobre', (req, res) => {
  res.send('Email: davi.barao@escola.pr.gov.br');
});

app.get('/Serviços', (req, res) => {
  res.send('Desenvolvimento Web, Suporte Técnicos E Consultoria.');
});

app.listen(3000);
