const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validateAddress } = require('../middleware/validation');
const { uploadUserAvatar } = require('../middleware/upload');

// Protected routes
router.get('/profile', userController.getUserProfile);
router.put('/profile', userController.updateUserProfile);
router.put('/avatar', userController.updateUserAvatar);

// Address routes
router.get('/addresses', userController.getUserAddresses);
router.post('/addresses', userController.addUserAddress);
router.put('/addresses/:id', userController.updateUserAddress);
router.delete('/addresses/:id', userController.deleteUserAddress);

module.exports = router;
