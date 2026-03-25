import express from 'express';
import { createInventoty, getInventory } from '../controllers/inventoryController.js';

const router = express.Router();

router.post('/',createInventoty);
router.get('/',getInventory);

export default router;