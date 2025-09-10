const express= require('express');
const router = express.Router();
const controller = require('./songController');
const { authenticateToken } = require('../user/authMiddleware');

router.get('/',authenticateToken,controller.get)
router.get('/:id',authenticateToken,controller.getById);
router.post ('/',authenticateToken,controller.create);
router.delete('/:id',authenticateToken,controller.delete);
router.put  ('/:id',authenticateToken,controller.update);
router.get('/gender/:gender', authenticateToken, controller.getGender);

module.exports=router;     