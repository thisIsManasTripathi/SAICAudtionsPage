const { Router } = require('express')
const indexController = require('../controllers/indexController')

indexRouter = Router()

indexRouter.get('/',indexController.renderHome)

module.exports = indexRouter