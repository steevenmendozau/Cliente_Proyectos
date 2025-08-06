var express = require('express');
var router = express.Router();
const { Proyecto } = require('../models');

/* PÁGINA DE INFORMACIÓN DE LA API */
router.get('/', function(req, res, next) {
  res.render('index', {
    title: 'API REST - Gestión de Proyectos',
    message: 'Servidor de API funcionando correctamente'
  });
});

/* API REST ENDPOINTS */

/* GET /api/proyectos - Obtener todos los proyectos */
router.get('/api/proyectos', async function(req, res, next) {
  try {
    const proyectos = await Proyecto.findAll({
      order: [['id', 'ASC']]
    });
    
    res.json({
      success: true,
      data: proyectos,
      total: proyectos.length
    });
  } catch (error) {
    console.error('Error al obtener proyectos:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: error.message
    });
  }
});

/* GET /api/proyectos/:id - Obtener un proyecto por ID */
router.get('/api/proyectos/:id', async function(req, res, next) {
  try {
    const { id } = req.params;
    
    const proyecto = await Proyecto.findByPk(id);
    
    if (!proyecto) {
      return res.status(404).json({
        success: false,
        error: 'Proyecto no encontrado',
        message: `No se encontró un proyecto con ID ${id}`
      });
    }
    
    res.json({
      success: true,
      data: proyecto
    });
  } catch (error) {
    console.error('Error al obtener proyecto:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: error.message
    });
  }
});

/* POST /api/proyectos - Crear un nuevo proyecto */
router.post('/api/proyectos', async function(req, res, next) {
  try {
    const { grupo, titulo, calificacion } = req.body;
    
    // Validaciones
    if (!grupo || !titulo || calificacion === undefined || calificacion === null) {
      return res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Los campos grupo, titulo y calificacion son obligatorios'
      });
    }
    
    // Validar calificación
    const cal = parseFloat(calificacion);
    if (isNaN(cal) || cal < 0 || cal > 10) {
      return res.status(400).json({
        success: false,
        error: 'Calificación inválida',
        message: 'La calificación debe ser un número entre 0 y 10'
      });
    }
    
    // Crear el proyecto
    const nuevoProyecto = await Proyecto.create({
      grupo: grupo.trim(),
      titulo: titulo.trim(),
      calificacion: cal
    });
    
    res.status(201).json({
      success: true,
      data: nuevoProyecto,
      message: 'Proyecto creado exitosamente'
    });
    
  } catch (error) {
    console.error('Error al crear proyecto:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: error.message
    });
  }
});

/* PUT /api/proyectos/:id - Actualizar un proyecto */
router.put('/api/proyectos/:id', async function(req, res, next) {
  try {
    const { id } = req.params;
    const { grupo, titulo, calificacion } = req.body;
    
    const proyecto = await Proyecto.findByPk(id);
    
    if (!proyecto) {
      return res.status(404).json({
        success: false,
        error: 'Proyecto no encontrado',
        message: `No se encontró un proyecto con ID ${id}`
      });
    }
    
    // Validar calificación si se proporciona
    if (calificacion !== undefined) {
      const cal = parseFloat(calificacion);
      if (isNaN(cal) || cal < 0 || cal > 10) {
        return res.status(400).json({
          success: false,
          error: 'Calificación inválida',
          message: 'La calificación debe ser un número entre 0 y 10'
        });
      }
    }
    
    // Actualizar campos
    const datosActualizados = {};
    if (grupo) datosActualizados.grupo = grupo.trim();
    if (titulo) datosActualizados.titulo = titulo.trim();
    if (calificacion !== undefined) datosActualizados.calificacion = parseFloat(calificacion);
    
    await proyecto.update(datosActualizados);
    
    res.json({
      success: true,
      data: proyecto,
      message: 'Proyecto actualizado exitosamente'
    });
    
  } catch (error) {
    console.error('Error al actualizar proyecto:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: error.message
    });
  }
});

/* DELETE /api/proyectos/:id - Eliminar un proyecto */
router.delete('/api/proyectos/:id', async function(req, res, next) {
  try {
    const { id } = req.params;
    
    const proyecto = await Proyecto.findByPk(id);
    
    if (!proyecto) {
      return res.status(404).json({
        success: false,
        error: 'Proyecto no encontrado',
        message: `No se encontró un proyecto con ID ${id}`
      });
    }
    
    await proyecto.destroy();
    
    res.json({
      success: true,
      message: 'Proyecto eliminado exitosamente'
    });
    
  } catch (error) {
    console.error('Error al eliminar proyecto:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: error.message
    });
  }
});

module.exports = router;
