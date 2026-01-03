const request = require('supertest');
const app = require('../index'); // Asegúrate de exportar tu app de Express

describe('GET /api/usuarios', () => {
  it('debe responder con un array de usuarios', async () => {
    const res = await request(app).get('/api/usuarios');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
