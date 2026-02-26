const express = require('express');
const router = express.Router();

// Example route for user registration
router.get('/users', (req, res) => {
    res.json({ message: 'User route is working!' });
});

module.exports = router;