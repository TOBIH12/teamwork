const express = require('express')
const {authMiddleware} = require('../../middlewares/authMiddleware')
const {createUser} = require('../../controllers/v1/usersControllers')
 



const router = express()

router.post('/admin/createUser', createUser);

module.exports = router;