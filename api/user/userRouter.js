const express=require('express');
const router = express.Router()
const controller = require('./userController');

router.get('/',controller.get);
router.get('/:id',controller.getById);
router.post('/register',controller.register);
router.post('/login',controller.login);
router.delete('/:id',controller.delete);
router.put('/:id',controller.update);
module.exports=router;
