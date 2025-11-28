import express from 'express'
const app = express()
import dotenv from 'dotenv'
const port = 3000
import cors from 'cors'
import { dataBase } from './config/db.js'
import { ConnectCloudinary } from './config/clodinary.js'
import adminRoute from './routes/adminRoute.js'
import doctorRoute from './routes/doctorRoute.js'
import userRoute from './routes/userRoute.js'


dotenv.config()

app.use(express.json())
app.use(cors())

dataBase()
ConnectCloudinary()


// apis endpoints
app.use('/api/admin',adminRoute)
app.use('/api/doctor',doctorRoute)
app.use('/api/user',userRoute)

app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))