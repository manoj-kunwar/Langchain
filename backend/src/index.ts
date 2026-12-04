import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { recommendRouter } from './routes/recommendate.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) =>{
  res.json({status : "ok" });
})

app.use("/api/recommed", recommendRouter);

const PORT = process.env.PORT || 8000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});