const express = require('express');
const app = express();
const sequelize = require('./config/database');

// load models
require('./models/book');
require('./models/member');
require('./models/borrowing');

// Import routes
const bookRoutes = require('./routes/bookRoutes');
const memberRoutes = require('./routes/memberRoutes');
const borrowingRoutes = require('./routes/borrowingRoutes');

// Middleware parsing JSON
app.use(express.json());

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/borrowings', borrowingRoutes);

// Connect database + start server
const PORT = 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL connected!');

    // Buat tabel otomatis kalau belum ada
    await sequelize.sync({ alter: true });
    console.log('Models synced!');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Database error:', err);
  }
})();
