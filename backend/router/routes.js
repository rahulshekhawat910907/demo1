const router = require('express').Router();
const { registerUser, loginUser  } = require('../controller/user');
const  {apply} = require('../controller/apply');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/apply', apply);

module.exports = router;