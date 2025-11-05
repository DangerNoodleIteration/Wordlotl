import express from 'express';
import wordRouter from './routes/words.js';

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.status(200).send('TEST');
});

app.use('/api/words', wordRouter);

app.use((_req, res) => res.status(404).send('Not Found'));

app.listen(PORT, () => {
  console.log(`👌 Server running on port ${PORT}`);
});
