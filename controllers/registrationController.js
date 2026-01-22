// const wordService = require('../db/wordService')

async function renderHome(req, res){
    res.render('registrationPage')
}

module.exports = {
    renderHome: renderHome
}