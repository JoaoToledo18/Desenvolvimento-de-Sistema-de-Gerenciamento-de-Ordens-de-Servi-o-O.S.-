const express = require('express');
const router = express.Router();
const db = require('../db');


router.get('/', (req, res) => {
  db.query('SELECT * FROM ordens_servico', (err, results) => {
    if (err) throw err;
    res.render('index', { ordens: results });
  });
});


router.get('/os/nova', (req, res) => {
  res.render('novaOS');
});

router.post('/os', (req, res) => {
  const { cliente_nome, equipamento, descricao_problema } = req.body;
  const sql = 'INSERT INTO ordens_servico (cliente_nome, equipamento, descricao_problema) VALUES (?, ?, ?)';
  db.query(sql, [cliente_nome, equipamento, descricao_problema], err => {
    if (err) throw err;
    res.redirect('/');
  });
});

router.get('/os/:id/concluir', (req, res) => {
  const { id } = req.params;
  const sql = 'UPDATE ordens_servico SET status = "Concluído" WHERE id = ?';
  db.query(sql, [id], err => {
    if (err) throw err;
    res.redirect('/');
  });
});

router.get('/os/:id/deletar', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM ordens_servico WHERE id = ? AND status = "Aberto"';
  db.query(sql, [id], err => {
    if (err) throw err;
    res.redirect('/');
  });
});

module.exports = router;