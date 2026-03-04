import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

const DASHSCOPE_API_KEY = process.env.DASHSCOPE_API_KEY;

app.post('/api/qwen', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'No prompt provided' });
  }

  try {
    const response = await fetch(
      'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${DASHSCOPE_API_KEY}`
        },
        body: JSON.stringify({
          model: 'qwen-turbo',
          input: { prompt },
          parameters: { temperature: 0.3 }
        })
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'AI call failed' });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});