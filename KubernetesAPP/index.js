require('dotenv').config()
var express = require('express')
var app = express()

app.get('/', function(req, res){
    res.send(`Hello ${process.env.APP_ENV}`)
})

app.listen(process.env.PORT, function(){
    console.log(`App running in port ${process.env.PORT}`)
})