import express from 'express';
import dotenv from 'dotenv';
import faceRouter from './routes/face';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

// allow larger payloads for base64 images
app.use(express.json({ limit: '12mb' }));
app.use(express.urlencoded({ extended: true, limit: '12mb' }));

app.get('/', (_req, res) => res.json({ ok: true, msg: 'Face compare backend' }));
app.use('/api/face', faceRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
