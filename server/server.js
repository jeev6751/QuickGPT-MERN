//OpenAI is not required


import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './configs/db.js'
import userRouter from './routes/userRoutes.js'
import chatRouter from './routes/chatroutes.js'
import communityRouter from './routes/communityroutes.js'
import creditPlanRouter from './routes/creditplanroutes.js'
import paymentRouter from './routes/paymentroutes.js'

const app=express()

await connectDB()

//Middlware

app.use(cors())
app.use(express.json())

//Routes
app.get('/',(req,res)=> res.send('Server is Live'))
app.use('/api/user',userRouter)
app.use('/api/chat',chatRouter)
app.use('/api/community', communityRouter)
app.use('/api/credits', creditPlanRouter)
app.use('/api/payment', paymentRouter)

const PORT =process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})