const { Router } = require('express')
const registrationController = require('../controllers/registrationController')

registrationRouter = Router()

registrationRouter.get('/',registrationController.renderHome)

module.exports = registrationRouter