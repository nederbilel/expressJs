const path = require('path');
const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const workHours = require('./src/middleware/workHours');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('views', path.join(__dirname, 'src', 'views'));
app.set('view engine', 'ejs');
app.use(expressLayouts);  
app.set('layout', 'layout');

// Static files
app.use('/public', express.static(path.join(__dirname, 'public')));

// Working hours middleware
app.use(workHours);

// Routes
const router = require('./src/routes');
app.use('/', router);

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { title: 'Server Error', error: err });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
