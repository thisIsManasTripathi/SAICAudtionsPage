const indexService = require('../db/indexService')

async function renderHome(req, res){
    res.render('homePage')
}

module.exports = {
    renderHome: renderHome
}
