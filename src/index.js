import express from 'express'
import UserRouter from './router/user.router.js'
import LoginRouter from './router/login.router.js'
const app = express()

app.use(express.json()); 


app.use("/api/v1/user",UserRouter)
app.use("/api/v1/login",LoginRouter)

app.listen(3000, ()=>{
    console.log("express server started");
})

