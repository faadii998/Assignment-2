const request = require('supertest');
const app = require('../src/app');
const { pool, initializeDatabase } = require('../src/db');

// This test connects to a real PostgreSQL database; no database/API mocks are used.
describe('POST /users integration test', () => {
  const testEmail = `integration-${Date.now()}@example.com`;

  beforeAll(async () => {
    await initializeDatabase();
  });

  afterAll(async () => {
    // Ensure test data is removed even if an assertion fails.
    await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
    await pool.end();
  });

  test('creates a user and stores the user in PostgreSQL', async () => {
    const userData = {
      name: 'Integration Test User',
      email: testEmail,
    };

    const response = await request(app)
      .post('/users')
      .send(userData)
      .expect('Content-Type', /json/)
      .expect(201);

    expect(response.body.message).toBe('User created successfully.');
    expect(response.body.user).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        name: userData.name,
        email: userData.email,
      })
    );

    // Query PostgreSQL directly to verify that the record was persisted.
    const databaseResult = await pool.query(
      'SELECT id, name, email FROM users WHERE email = $1',
      [testEmail]
    );

    expect(databaseResult.rowCount).toBe(1);
    expect(databaseResult.rows[0]).toEqual(
      expect.objectContaining({
        name: userData.name,
        email: userData.email,
      })
    );
  });
});
