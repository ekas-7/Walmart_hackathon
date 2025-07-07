import express from 'express'
import cors from 'cors';
import 'dotenv/config'

import connectDB from './config/db.js';
import authRouter from './routes/AuthRoutes.js';
import adminRouter from './routes/AdminRoutes.js';
import userRouter from './routes/UserRoutes.js';
import chatbotRouter from './routes/ChatbotRoutes.js';

const app = express();
const PORT = process.env.SERVER_PORT || 3000;

app.use(express.json())
app.use(cors()) 
connectDB();

console.log("hello");

app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api/user', userRouter);
app.use('/api/chatbot', chatbotRouter);

app.listen(PORT,() => {
    console.log(`server stated on ${PORT} :-`);
})
