const express = require('express')
const router = express.Router()
const db = require('../db')

router.get('/',(req,res)=>{
    db.query('SELECT id, usuario FROM usuarios' , (err, results)=>{
        if (err) throw err;
        res.render('usuarios',{
            usuarios: results,
            tipo:req.session.tipo
        })
    })
})

module.exports = router