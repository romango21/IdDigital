-- Tabla de usuarios
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('estudiante', 'profesor', 'admin')),
    activo BOOLEAN DEFAULT TRUE
);

-- Tabla de estudiantes
CREATE TABLE estudiantes (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
    grado VARCHAR(20),
    matricula VARCHAR(50) UNIQUE,
    dispositivo_id INTEGER REFERENCES dispositivos(id)
);

-- Tabla de profesores
CREATE TABLE profesores (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
    especialidad VARCHAR(100)
);

-- Tabla de administradores
CREATE TABLE administradores (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla de dispositivos
CREATE TABLE dispositivos (
    id SERIAL PRIMARY KEY,
    codigo VARCHAR(50) UNIQUE NOT NULL,
    estudiante_id INTEGER REFERENCES estudiantes(id),
    estado VARCHAR(30),
    bateria INTEGER,
    version VARCHAR(20),
    ultima_conexion TIMESTAMP
);

-- Tabla de salones
CREATE TABLE salones (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    capacidad INTEGER,
    estado VARCHAR(30)
);

-- Tabla de asignaturas
CREATE TABLE asignaturas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    profesor_id INTEGER REFERENCES profesores(id)
);

-- Tabla de clases
CREATE TABLE clases (
    id SERIAL PRIMARY KEY,
    asignatura_id INTEGER REFERENCES asignaturas(id),
    salon_id INTEGER REFERENCES salones(id),
    horario VARCHAR(100),
    estado VARCHAR(20) CHECK (estado IN ('activa', 'archivada'))
);

-- Tabla de calificaciones
CREATE TABLE calificaciones (
    id SERIAL PRIMARY KEY,
    estudiante_id INTEGER REFERENCES estudiantes(id),
    asignatura_id INTEGER REFERENCES asignaturas(id),
    periodo VARCHAR(50),
    tipo VARCHAR(50),
    valor DECIMAL(3,2),
    fecha DATE
);

-- Tabla de asistencias
CREATE TABLE asistencias (
    id SERIAL PRIMARY KEY,
    estudiante_id INTEGER REFERENCES estudiantes(id),
    clase_id INTEGER REFERENCES clases(id),
    fecha DATE,
    estado VARCHAR(20) CHECK (estado IN ('presente', 'ausente', 'tarde'))
);

-- Tabla de preguntas
CREATE TABLE preguntas (
    id SERIAL PRIMARY KEY,
    profesor_id INTEGER REFERENCES profesores(id),
    texto TEXT NOT NULL,
    opciones JSONB,
    correcta CHAR(1),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de respuestas
CREATE TABLE respuestas (
    id SERIAL PRIMARY KEY,
    pregunta_id INTEGER REFERENCES preguntas(id),
    estudiante_id INTEGER REFERENCES estudiantes(id),
    respuesta CHAR(1),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de reportes
CREATE TABLE reportes (
    id SERIAL PRIMARY KEY,
    tipo VARCHAR(50),
    descripcion TEXT,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    usuario_id INTEGER REFERENCES usuarios(id)
);

-- Tabla de notificaciones
CREATE TABLE notificaciones (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id),
    mensaje TEXT,
    leida BOOLEAN DEFAULT FALSE,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de configuraciones
CREATE TABLE configuraciones (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id),
    tema VARCHAR(20),
    idioma VARCHAR(20),
    notificaciones BOOLEAN,
    alertas BOOLEAN
);
