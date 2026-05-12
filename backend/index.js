import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './routes/routes.js';

dotenv.config();

const app = express();


app.use(cors({
  origin: [
     "http://localhost:5173",
    "https://rahul-portfolio-brown-one.vercel.app",],
  credentials: true
}));

app.use(express.json());

app.use('/api/v1/portfolio',router);

const PORT = process.env.PORT || 5050 ;


app.listen(PORT, ()=>{
    console.log(`your app is running ${PORT}`)
})





