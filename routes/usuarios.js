const express = require('express');
const router = express.Router();
const Usuario = require('../models/usuario');
const { UniqueConstraintError } = require('sequelize');

// GET /usuarios - list all users
router.get('/', async (req, res) => {
  try {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

// POST /usuarios - create a new user (validate unique email)
router.post('/', async (req, res) => {
  const { nombre, email, edad } = req.body;
  if (!nombre || !email) {
    return res.status(400).json({ error: 'nombre y email son obligatorios' });
  }

  try {
    // check existing email
    const exists = await Usuario.findOne({ where: { email } });
    if (exists) return res.status(409).json({ error: 'Email ya registrado' });

    const usuario = await Usuario.create({ nombre, email, edad });
    res.status(201).json(usuario);
  } catch (err) {
    console.error(err);
    if (err instanceof UniqueConstraintError) {
      return res.status(409).json({ error: 'Email ya registrado' });
    }
    res.status(500).json({ error: 'Error al crear usuario' });
  }
});

// PUT /usuarios/:id - update user by ID
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, email, edad } = req.body;

  try {
    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    // if email changed, check uniqueness
    if (email && email !== usuario.email) {
      const exists = await Usuario.findOne({ where: { email } });
      if (exists) return res.status(409).json({ error: 'Email ya registrado' });
    }

    usuario.nombre = nombre !== undefined ? nombre : usuario.nombre;
    usuario.email = email !== undefined ? email : usuario.email;
    usuario.edad = edad !== undefined ? edad : usuario.edad;

    await usuario.save();
    res.json(usuario);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
});

// DELETE /usuarios/:id - delete user by ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    await usuario.destroy();
    res.json({ message: 'Usuario eliminado' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar usuario' });
  }
});

module.exports = router;
