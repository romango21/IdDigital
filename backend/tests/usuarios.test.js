const request = require('supertest');
const app = require('../index'); // Asegúrate de exportar tu app de Express

describe('Usuarios API', () => {
  let token;

  beforeAll(async () => {
    // Realiza login como admin y guarda el token
    const res = await request(app)
      .post('/api/login')
      .send({ email: 'admin@iddigital.com', password: 'tu_contraseña_admin' });
    token = res.body.token;
  });

  it('debe obtener todos los usuarios (solo admin)', async () => {
    const res = await request(app)
      .get('/api/usuarios')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('debe rechazar acceso sin token', async () => {
    const res = await request(app).get('/api/usuarios');
    expect(res.statusCode).toBe(401);
  });
});

// Si necesitas cerrar la conexión, descomenta y ajusta esto:
// afterAll(async () => {
//   await db.end(); // O await sequelize.close();
// });
