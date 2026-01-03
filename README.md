# ID Digital - Plataforma Educativa Interactiva

Una plataforma educativa integral diseñada para gestionar aulas digitales interactivas, permitiendo a profesores realizar sesiones en tiempo real con estudiantes usando dispositivos digitales.

## 🚀 Características Principales

- **Sesiones Interactivas**: Los profesores pueden hacer preguntas y recibir respuestas instantáneas de los estudiantes
- **Gestión de Dispositivos**: Monitoreo en tiempo real de conectividad, batería y estado de dispositivos digitales
- **Tres Roles de Usuario**: Estudiantes, Profesores y Administradores con interfaces específicas
- **Gestión Académica**: Calificaciones, asistencias, materias y reportes
- **Análisis en Tiempo Real**: Estadísticas y gráficos de rendimiento
- **Autenticación Segura**: Sistema JWT con roles y permisos

## 🛠️ Tecnologías

### Frontend
- **React 19** - Biblioteca de interfaz de usuario
- **React Router DOM** - Navegación y rutas
- **Vite** - Herramienta de construcción rápida
- **Tailwind CSS** - Framework de estilos
- **Chart.js** - Visualización de datos

### Backend
- **Express.js 5.1** - Framework de servidor
- **PostgreSQL** - Base de datos relacional
- **JWT** - Autenticación y autorización
- **bcryptjs** - Encriptación de contraseñas
- **express-validator** - Validación de datos

## 📋 Requisitos Previos

- Node.js (v16 o superior)
- PostgreSQL (v12 o superior)
- npm o yarn

## 🔧 Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/iddigital.git
cd iddigital
```

### 2. Instalar dependencias del frontend
```bash
npm install
```

### 3. Instalar dependencias del backend
```bash
cd backend
npm install
```

### 4. Configurar la base de datos
```bash
# Crear base de datos PostgreSQL
createdb iddigital

# Ejecutar el schema
psql -d iddigital -f backend/database/schema.sql
```

### 5. Configurar variables de entorno
Crear archivo `.env` en la carpeta `backend`:
```env
PORT=3001
PGHOST=localhost
PGUSER=tu_usuario
PGPASSWORD=tu_contraseña
PGDATABASE=iddigital
PGPORT=5432
JWT_SECRET=tu_secreto_jwt
```

## 🚀 Uso

### Desarrollo

#### Iniciar el backend
```bash
cd backend
npm start
```

#### Iniciar el frontend
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Producción
```bash
npm run build
```

## 👥 Roles de Usuario

### 📚 Estudiantes
- Ver calificaciones por materia y período
- Consultar asistencias y porcentajes
- Revisar materias inscritas
- Monitorear estado del dispositivo personal

### 👨‍🏫 Profesores
- Gestionar clases y sesiones interactivas
- Crear y administrar preguntas
- Monitorear dispositivos de estudiantes
- Ver estadísticas y análisis de rendimiento
- Control de sesiones en tiempo real

### 👨‍💼 Administradores
- Gestión completa de usuarios
- Administración de salones y profesores
- Generación de reportes del sistema
- Monitoreo de seguridad y estado del sistema
- Configuración global de la plataforma

## 📊 Base de Datos

El sistema utiliza 13 tablas principales:
- `usuarios` - Cuentas de usuario con roles
- `estudiantes` - Perfiles de estudiantes
- `profesores` - Perfiles de profesores
- `dispositivos` - Dispositivos digitales con estado
- `salones` - Información de aulas
- `asignaturas` - Materias/cursos
- `clases` - Sesiones de clase
- `calificaciones` - Registros de notas
- `asistencias` - Control de asistencia
- `preguntas` - Banco de preguntas
- `respuestas` - Respuestas de estudiantes
- `reportes` - Reportes del sistema
- `notificaciones` - Notificaciones de usuarios

## 🔐 API Endpoints

### Autenticación
- `POST /api/login` - Iniciar sesión
- `POST /api/register` - Registrar usuario

### Gestión de Usuarios (Admin)
- `GET /api/usuarios` - Listar usuarios
- `POST /api/usuarios` - Crear usuario
- `PUT /api/usuarios/:id` - Actualizar usuario
- `DELETE /api/usuarios/:id` - Eliminar usuario

### Gestión Académica
- `GET /api/estudiantes` - Listar estudiantes
- `GET /api/profesores` - Listar profesores
- `GET /api/asignaturas` - Listar materias
- `GET /api/calificaciones` - Consultar calificaciones
- `GET /api/asistencias` - Consultar asistencias

### Dispositivos y Sesiones
- `GET /api/dispositivos` - Estado de dispositivos
- `POST /api/preguntas` - Crear pregunta
- `GET /api/estadisticas` - Obtener estadísticas

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 📞 Contacto

Tu Nombre - tu.email@ejemplo.com

Link del Proyecto: [https://github.com/tu-usuario/iddigital](https://github.com/tu-usuario/iddigital)

## 🙏 Agradecimientos

- React Team por la excelente biblioteca
- Express.js por el framework robusto
- PostgreSQL por la base de datos confiable
- Tailwind CSS por el sistema de estilos
