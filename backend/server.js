import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import calculateRoutes from './routes/calculate.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/calculate', calculateRoutes);

app.get('/', (req, res) => {
  res.send('SmartGoal API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
