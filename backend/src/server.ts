import express from 'express';
import { port } from './config/serviceport.js';
import { prisma } from './db/db.js'
const app = express();

app.listen(port,()=>{
    console.log(`Server running on ${port}`);
})