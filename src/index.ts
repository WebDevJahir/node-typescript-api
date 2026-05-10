import express, {Express} from 'express';
import { connectDB } from './utils/db.js';
import {config} from 'dotenv';
import cors from 'cors';
import routes from './routes/index.js';
config();
connectDB();

const port : number = parseInt(process.env.PORT ?? '8080', 10) || 8080;

//DB connenct


const app : Express = express();

app.use(express.json());

app.use(cors(
    {
        origin: process.env.HOST_URL ?? '*',
    }

));

app.use("/api", routes)



app.get('/', (req, res) => {
  res.send('Hello, TypeScript with Node.js!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
