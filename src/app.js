import express from "express";

const app = express();

// Global middlewares
app.use(express.json())
app.use(express.urlencoded({extended: false}))

// Test server
app.get('/test', (req, res) => {
    res.json({message: 'hello word'})
})

export default  app