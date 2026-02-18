const router = require('express').Router()
const userController = require('./user.routes')

router.use('/users', userController)
module.exports = router
