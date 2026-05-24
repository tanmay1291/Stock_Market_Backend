import express from 'express'
import dotenv from"dotenv"
import {connectDatabase} from './db/connectDB.js'
import { loginController, registerController } from './controllers/userController.js';

dotenv.config();

const app = express();

connectDatabase();

app.use(express.json()); // Middleware


app.get('/',(req,res)=>{
    res.send("Home or / route page!")
})

app.post('/api/register', registerController)
app.post('/api/login', loginController)

app.listen(3000, (req, res)=>{
    console.log("Server running on port 3000");
})