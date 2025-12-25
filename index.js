require('dotenv').config()
console.log(process.env) // remove this after you've confirmed it is working
const { configDotenv } = require('dotenv')
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!');
})
app.get('/youtube',(req, res)=>{
    res.send(`<a href="http://www.youtube.com" target="_blank" rel="noopener noreferrer">Click here</a>`);
})
app.get('/instagram',(req, res)=>{
    res.send(`<a href="http://www.instagram.com" target="_blank" rel="noopener noreferrer">Click here</a>`)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
