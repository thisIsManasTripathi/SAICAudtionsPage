const express = require('express')
const path = require('node:path')
const indexRouter = require('./routes/indexRouter')
const registrationRouter = require('./routes/registrationRouter')
// const tipsRouter = require('./routes/tipsRouter')

app = express()

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")
app.set("view cache", false);
app.use(express.static('public'))

app.use(express.urlencoded({extended: true}))
app.use(express.static("public"));
app.use('/sign-up', registrationRouter)
// app.use('/tips', tipsRouter)
app.use('/', indexRouter)

app.listen(8080, (err)=>{
    console.log("sign-up is live :)")
    // console.log(err)
})