import express from 'express';
import cors from 'cors';
import { mockSessions, mockConversations, generateMockResponse } from './mockData.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/sessions', (req, res) => {
  res.json(mockSessions);
});

app.get('/api/new-chat', (req, res) => {
  const newSessionId = `session-${Date.now()}`;
  res.json({ sessionId: newSessionId });
});

app.get('/api/session/:id', (req, res) => {
  const { id } = req.params;
  const conversation = mockConversations[id] || [];
  res.json(conversation);
});

app.post('/api/chat/:id', (req, res) => {
  const { id } = req.params;
  const { question } = req.body;

  const response = generateMockResponse(question);
  res.json(response);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
