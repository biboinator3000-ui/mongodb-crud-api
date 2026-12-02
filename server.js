require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const userRoutes = require('./routes/users');
const projectRoutes = require('./routes/projects');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// მოთხოვნების ლოგირება
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.json({
    message: 'CRUD API მუშაობს',
    resources: ['/api/users', '/api/projects', '/api/tasks'],
  });
});

app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

// უცნობი მისამართი
app.use((req, res) => {
  res.status(404).json({ message: 'მისამართი ვერ მოიძებნა' });
});

async function start() {
  const mongoURI = process.env.MONGO_URI;
  if (!mongoURI) {
    console.error('MONGO_URI არ არის მითითებული .env ფაილში');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI, { dbName: process.env.DB_NAME || 'Portfolio' });
    console.log('MongoDB-სთან კავშირი დამყარდა');
    app.listen(PORT, () => console.log(`სერვერი მუშაობს: http://localhost:${PORT}`));
  } catch (err) {
    console.error('MongoDB-სთან დაკავშირება ვერ მოხერხდა:', err.message);
    process.exit(1);
  }
}

start();
