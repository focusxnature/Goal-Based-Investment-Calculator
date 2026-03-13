import express from 'express';
import { calculateGoal } from '../controllers/financeController.js';

const router = express.Router();

router.post('/', calculateGoal);

export default router;
