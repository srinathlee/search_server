import express, { Router } from 'express';
const app = express();
import cors from 'cors';
import dotenv from 'dotenv';
import dbconnect from './config/dbconfig.js';
import router from './routes/router.js';

dotenv.config();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(router)

const startServer = async () => {
  try {
    await dbconnect(); 
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Could not start server:", err);
    process.exit(1);
  }
};

startServer();
