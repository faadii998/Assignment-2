require('dotenv').config();
const app = require('./app');
const { initializeDatabase, pool } = require('./db');

const PORT = process.env.PORT || 3000;

initializeDatabase()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(async (error) => {
    console.error('Could not initialize database:', error);
    await pool.end();
    process.exit(1);
  });
