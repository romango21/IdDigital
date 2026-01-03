require('dotenv').config();
console.log("PORT:", process.env.PORT);
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const authMiddleware = require('./auth'); // Ajusta la ruta
const { body, validationResult } = require('express-validator');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.PGHOST,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  port: process.env.PGPORT,
});

// Middleware para autorizar múltiples roles
function authorizeRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.tipo)) {
      return res.status(403).json({ error: "No autorizado" });
    }
    next();
  };
}

// Prueba de conexión
app.get('/api/ping', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ success: true, time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Obtener todos los usuarios
app.get('/api/usuarios', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  try {
    const result = await pool.query('SELECT id, nombre, email, tipo, activo FROM usuarios');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Registrar un nuevo usuario
app.post(
  '/api/usuarios',
  authMiddleware,
  authorizeRoles('administrador'),
  [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('email').isEmail().withMessage('Email inválido'),
    body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
    body('tipo').isIn(['estudiante', 'profesor', 'administrador']).withMessage('Tipo de usuario inválido')
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  async (req, res) => {
    const { nombre, email, password, tipo } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO usuarios (nombre, email, password, tipo) VALUES ($1, $2, $3, $4) RETURNING id, nombre, email, tipo, activo',
        [nombre, email, password, tipo]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Actualizar un usuario
app.put('/api/usuarios/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  const { nombre, email, password, tipo } = req.body;
  try {
    const result = await pool.query(
      'UPDATE usuarios SET nombre=$1, email=$2, password=$3, tipo=$4 WHERE id=$5 RETURNING *',
      [nombre, email, password, tipo, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar un usuario
app.delete('/api/usuarios/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM usuarios WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== PROFESORES ===================

// Obtener todos los profesores
app.get('/api/profesores', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM profesores');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Registrar un nuevo profesor
app.post(
  '/api/profesores',
  authMiddleware,
  authorizeRoles('administrador'),
  [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('email').isEmail().withMessage('Email inválido'),
    body('especialidad').notEmpty().withMessage('La especialidad es obligatoria')
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  async (req, res) => {
    const { nombre, email, especialidad } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO profesores (nombre, email, especialidad) VALUES ($1, $2, $3) RETURNING *',
        [nombre, email, especialidad]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Actualizar un profesor
app.put('/api/profesores/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  const { nombre, email, especialidad } = req.body;
  try {
    const result = await pool.query(
      'UPDATE profesores SET nombre=$1, email=$2, especialidad=$3 WHERE id=$4 RETURNING *',
      [nombre, email, especialidad, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar un profesor
app.delete('/api/profesores/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM profesores WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== ESTUDIANTES ===================

// Obtener todos los estudiantes
app.get('/api/estudiantes', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM estudiantes');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Registrar un nuevo estudiante
app.post(
  '/api/estudiantes',
  authMiddleware,
  authorizeRoles('administrador'),
  [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('email').isEmail().withMessage('Email inválido'),
    body('grado').notEmpty().withMessage('El grado es obligatorio')
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  async (req, res) => {
    const { nombre, email, grado } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO estudiantes (nombre, email, grado) VALUES ($1, $2, $3) RETURNING *',
        [nombre, email, grado]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Actualizar un estudiante
app.put('/api/estudiantes/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  const { nombre, email, grado } = req.body;
  try {
    const result = await pool.query(
      'UPDATE estudiantes SET nombre=$1, email=$2, grado=$3 WHERE id=$4 RETURNING *',
      [nombre, email, grado, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar un estudiante
app.delete('/api/estudiantes/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM estudiantes WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== SALONES ===================

// Obtener todos los salones
app.get('/api/salones', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM salones');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Registrar un nuevo salón
app.post(
  '/api/salones',
  authMiddleware,
  authorizeRoles('administrador'),
  [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('capacidad').isInt({ min: 1 }).withMessage('La capacidad debe ser un número entero positivo'),
    body('estado').notEmpty().withMessage('El estado es obligatorio')
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  async (req, res) => {
    const { nombre, capacidad, estado } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO salones (nombre, capacidad, estado) VALUES ($1, $2, $3) RETURNING *',
        [nombre, capacidad, estado]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Actualizar un salón
app.put('/api/salones/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  const { nombre, capacidad, estado } = req.body;
  try {
    const result = await pool.query(
      'UPDATE salones SET nombre=$1, capacidad=$2, estado=$3 WHERE id=$4 RETURNING *',
      [nombre, capacidad, estado, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar un salón
app.delete('/api/salones/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM salones WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== ASIGNATURAS ===================

// Obtener todas las asignaturas
app.get('/api/asignaturas', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM asignaturas');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Registrar una nueva asignatura
app.post(
  '/api/asignaturas',
  authMiddleware,
  authorizeRoles('administrador', 'profesor'),
  [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('profesor').isInt().withMessage('El ID del profesor debe ser un número'),
    body('progreso').isInt({ min: 0, max: 100 }).withMessage('El progreso debe ser un número entre 0 y 100')
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  async (req, res) => {
    const { nombre, profesor, progreso } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO asignaturas (nombre, profesor, progreso) VALUES ($1, $2, $3) RETURNING *',
        [nombre, profesor, progreso]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Actualizar una asignatura
app.put('/api/asignaturas/:id', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  const { id } = req.params;
  const { nombre, profesor, progreso } = req.body;
  try {
    const result = await pool.query(
      'UPDATE asignaturas SET nombre=$1, profesor=$2, progreso=$3 WHERE id=$4 RETURNING *',
      [nombre, profesor, progreso, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar una asignatura
app.delete('/api/asignaturas/:id', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM asignaturas WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== DISPOSITIVOS ===================

// Obtener todos los dispositivos
app.get('/api/dispositivos', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM dispositivos');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Registrar un nuevo dispositivo
app.post(
  '/api/dispositivos',
  authMiddleware,
  authorizeRoles('administrador', 'profesor'),
  [
    body('codigo').notEmpty().withMessage('El código es obligatorio'),
    body('estado').notEmpty().withMessage('El estado es obligatorio'),
    body('bateria').isInt({ min: 0, max: 100 }).withMessage('La batería debe ser un número entre 0 y 100'),
    body('version').notEmpty().withMessage('La versión es obligatoria'),
    body('usuario_id').isInt().withMessage('El ID de usuario debe ser un número')
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  async (req, res) => {
    const { codigo, estado, bateria, version, usuario_id } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO dispositivos (codigo, estado, bateria, version, usuario_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [codigo, estado, bateria, version, usuario_id]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Actualizar un dispositivo
app.put('/api/dispositivos/:id', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  const { id } = req.params;
  const { codigo, estado, bateria, version, usuario_id } = req.body;
  try {
    const result = await pool.query(
      'UPDATE dispositivos SET codigo=$1, estado=$2, bateria=$3, version=$4, usuario_id=$5 WHERE id=$6 RETURNING *',
      [codigo, estado, bateria, version, usuario_id, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar un dispositivo
app.delete('/api/dispositivos/:id', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM dispositivos WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== PREGUNTAS ===================

// Obtener todas las preguntas
app.get('/api/preguntas', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM preguntas');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Registrar una nueva pregunta
app.post(
  '/api/preguntas',
  authMiddleware,
  authorizeRoles('administrador', 'profesor'),
  [
    body('texto').notEmpty().withMessage('El texto de la pregunta es obligatorio'),
    body('opciones').isArray({ min: 2 }).withMessage('Las opciones deben ser un array con al menos 2 elementos'),
    body('correcta').notEmpty().withMessage('La respuesta correcta es obligatoria'),
    body('profesor_id').isInt().withMessage('El ID del profesor debe ser un número')
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  async (req, res) => {
    const { texto, opciones, correcta, profesor_id } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO preguntas (texto, opciones, correcta, profesor_id) VALUES ($1, $2, $3, $4) RETURNING *',
        [texto, opciones, correcta, profesor_id]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Actualizar una pregunta
app.put('/api/preguntas/:id', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  const { id } = req.params;
  const { texto, opciones, correcta, profesor_id } = req.body;
  try {
    const result = await pool.query(
      'UPDATE preguntas SET texto=$1, opciones=$2, correcta=$3, profesor_id=$4 WHERE id=$5 RETURNING *',
      [texto, opciones, correcta, profesor_id, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar una pregunta
app.delete('/api/preguntas/:id', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM preguntas WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== REPORTES ===================

// Obtener todos los reportes
app.get('/api/reportes', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM reportes');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Registrar un nuevo reporte
app.post(
  '/api/reportes',
  authMiddleware,
  authorizeRoles('administrador'),
  [
    body('tipo').notEmpty().withMessage('El tipo es obligatorio'),
    body('descripcion').notEmpty().withMessage('La descripción es obligatoria'),
    body('usuario_id').isInt().withMessage('El ID de usuario debe ser un número')
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  async (req, res) => {
    const { tipo, descripcion, usuario_id } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO reportes (tipo, descripcion, usuario_id) VALUES ($1, $2, $3) RETURNING *',
        [tipo, descripcion, usuario_id]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Actualizar un reporte
app.put('/api/reportes/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  const { tipo, descripcion, usuario_id } = req.body;
  try {
    const result = await pool.query(
      'UPDATE reportes SET tipo=$1, descripcion=$2, usuario_id=$3 WHERE id=$4 RETURNING *',
      [tipo, descripcion, usuario_id, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar un reporte
app.delete('/api/reportes/:id', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM reportes WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== ESTADÍSTICAS ===================

app.get('/api/estadisticas', authMiddleware, authorizeRoles('administrador', 'profesor'), async (req, res) => {
  try {
    // Ejemplo: cantidad de usuarios, profesores, estudiantes
    const usuarios = await pool.query('SELECT COUNT(*) FROM usuarios');
    const profesores = await pool.query('SELECT COUNT(*) FROM profesores');
    const estudiantes = await pool.query('SELECT COUNT(*) FROM estudiantes');
    res.json({
      usuarios: usuarios.rows[0].count,
      profesores: profesores.rows[0].count,
      estudiantes: estudiantes.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== CONFIGURACIÓN ===================

// Obtener configuración de un usuario
app.get('/api/configuraciones', authMiddleware, authorizeRoles('administrador'), async (req, res) => {
  const { usuario } = req.query;
  try {
    const result = await pool.query('SELECT * FROM configuraciones WHERE usuario=$1', [usuario]);
    res.json(result.rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar configuración de un usuario
app.put(
  '/api/configuraciones',
  authMiddleware,
  authorizeRoles('administrador'),
  [
    body('usuario').isInt().withMessage('El ID de usuario debe ser un número'),
    body('tema').notEmpty().withMessage('El tema es obligatorio'),
    body('idioma').notEmpty().withMessage('El idioma es obligatorio'),
    body('notificaciones').isBoolean().withMessage('El campo notificaciones debe ser booleano')
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  async (req, res) => {
    const { usuario, tema, idioma, notificaciones } = req.body;
    try {
      const result = await pool.query(
        'UPDATE configuraciones SET tema=$1, idioma=$2, notificaciones=$3 WHERE usuario=$4 RETURNING *',
        [tema, idioma, notificaciones, usuario]
      );
      res.json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Registro de usuario (con hash de contraseña)
app.post('/api/register', async (req, res) => {
  const { nombre, email, password, tipo } = req.body;
  if (!nombre || !email || !password || !tipo) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO usuarios (nombre, email, password, tipo) VALUES ($1, $2, $3, $4) RETURNING id, nombre, email, tipo, activo',
      [nombre, email, hashedPassword, tipo]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login de usuario
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }
  try {
    const result = await pool.query('SELECT * FROM usuarios WHERE email=$1', [email]);
    const user = result.rows[0];
    if (!user) return res.status(401).json({ error: "Usuario o contraseña incorrectos" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: "Usuario o contraseña incorrectos" });

    // Generar token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, tipo: user.tipo },
      process.env.JWT_SECRET || 'secreto', // Usa una variable de entorno en producción
      { expiresIn: '8h' }
    );
    res.json({ token, user: { id: user.id, nombre: user.nombre, email: user.email, tipo: user.tipo } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

console.log(process.env);

// Middleware global de manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  // Puedes personalizar el mensaje según el entorno
  res.status(500).json({ error: 'Error interno del servidor' });
});

if (require.main === module) {
  app.listen(process.env.PORT, () => {
    console.log(`Servidor escuchando en puerto ${process.env.PORT}`);
  });
}

module.exports = app;
