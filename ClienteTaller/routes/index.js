var express = require('express');
var router = express.Router();

/* GET home page - Vista principal que consume la API */
router.get('/', function(req, res, next) {
  res.render('index', { 
    title: 'Gestión de Proyectos - Cliente' 
  });
});

/* GET formulario nuevo proyecto */
router.get('/nuevo-proyecto', function(req, res, next) {
  res.render('nuevoProyecto', { 
    title: 'Nuevo Proyecto - Cliente' 
  });
});

module.exports = router;
