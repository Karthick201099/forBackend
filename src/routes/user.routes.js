const router = require('express').Router()
const userController = require('../controller/user.controller')
// create multi data
router.post('/createUsers', userController.createUsers)
// get all user
router.get('/getUsers', userController.getUser)
// get user by id
router.get('/getUserById/:id', userController.getUserById)
// get user by email or phone number
router.get('/getDataByEmailOrPhone', userController.getDataByEmailOrPhone)
// update user
router.put('/updateUser/:id', userController.updateUser)
// delete user
router.delete('/deleteUser/:id', userController.deleteUser)

module.exports = router