const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const registerRoutes = require('./routes/register');
const authRoutes = require('./routes/auth');
const loggerMiddleware = require('./middlewares/LoggerMiddleware');

const app = express();
const PORT = 3001;

// Enable CORS for frontend communication
app.use(cors({
  origin: 'http://localhost:5173', // Vite default port
  credentials: true
}));

app.use(bodyParser.json());
app.use(loggerMiddleware);

app.use('/evaluation-service/register', registerRoutes);
app.use('/evaluation-service/auth', authRoutes);

app.get('/', (req, res) => res.send('Affordmed Authentication Server Running'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
