// Vercel Function entry. vercel.json rewrites every /api/* request here,
// and Express routes it by the original path (/api/ai/chat, /api/teaching-assistant).
import app from '../server/app.js';

export default app;
