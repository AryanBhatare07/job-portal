import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './utils/db.js'
import userRoute from './routes/user.routes.js'
import companyRoute from './routes/company.routes.js'
import jobRoute from './routes/job.routes.js'
import ApplicationRoute from './routes/application.route.js'
dotenv.config({})

const app = express()
const PORT = process.env.PORT || 5000

//middleware
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

const corsOptions = {
    origin : [`http://localhost:5121`],
    credentials: true
}
app.use(cors(corsOptions))

//api's
app.use('/api/users',userRoute)
app.use('/api/company',companyRoute)
app.use('/api/jobs',jobRoute)
app.use('/api/application',ApplicationRoute)

app.listen(PORT,()=>{
    connectDB()
    console.log(`Server running on http://localhost:${PORT}`)
})                                              