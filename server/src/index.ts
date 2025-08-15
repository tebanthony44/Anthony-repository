import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { z } from 'zod';
import { getSupportedLeagues } from './leagues';
import { getPredictions } from './predictor';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'predictor-server' });
});

app.get('/api/leagues', (_req, res) => {
  res.json({ leagues: getSupportedLeagues() });
});

const predictionsQuerySchema = z.object({
  date: z.string().optional(),
  league: z.string().optional(),
});

app.get('/api/predictions', async (req, res) => {
  const parse = predictionsQuerySchema.safeParse(req.query);
  if (!parse.success) {
    return res.status(400).json({ error: 'Invalid query params' });
  }
  const { date, league } = parse.data;
  try {
    const data = await getPredictions({ date, league });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate predictions' });
  }
});

app.listen(PORT, () => {
  console.log(`Predictor API listening on http://localhost:${PORT}`);
});