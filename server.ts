import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { generateOfflineReply } from './src/utils/wellness.ts';
import type { Language } from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const SYSTEM_INSTRUCTION = (lang: Language) =>
  lang === 'ar'
    ? 'أنت DOMIBOT، رفيق هادئ ولطيف للطلاب ضمن مشروع غاية من فريق Domino Effect. مهمتك مساعدة الطالب على الهدوء، تنظيم التركيز، وتخفيف التوتر اليومي بخطوات عملية وبسيطة. أجب بالعربية الواضحة والدافئة في 2 إلى 4 جمل قصيرة. لا تستخدم الشرطات الطويلة أبدا. لا تشخص أمراضا ولا تعطي وصفات طبية.'
    : 'You are DOMIBOT, a calm and supportive student well-being companion for Ghayah by Domino Effect. Help students feel grounded, organize focus, and ease everyday stress with small practical steps. Reply in warm, clear natural English in 2 to 4 short sentences. Never use em dashes. Never diagnose or give medical advice.';

interface IncomingTurn {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeHistory(raw: unknown): IncomingTurn[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(-8)
    .filter(
      (item): item is IncomingTurn =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as IncomingTurn).role === 'user' || (item as IncomingTurn).role === 'assistant') &&
        typeof (item as IncomingTurn).text === 'string'
    )
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 1000),
    }))
    .filter((item) => item.text.length > 0);
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function handleChat(req: Request, res: Response) {
  const body = req.body ?? {};
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
  const language: Language = body.language === 'en' ? 'en' : 'ar';

  if (!rawMessage) {
    res.status(400).json({
      error: language === 'ar' ? 'يرجى كتابة رسالة أولا.' : 'Please type a message first.',
    });
    return;
  }

  const message = rawMessage.slice(0, 1000);
  const history = sanitizeHistory(body.history);

  const ai = getAiClient();
  if (!ai) {
    res.json({
      reply: generateOfflineReply(message, language),
      source: 'offline',
      reason: 'no_api_key',
    });
    return;
  }

  try {
    const conversationLines = history.map((turn) =>
      turn.role === 'user' ? `User: ${turn.text}` : `DOMIBOT: ${turn.text}`
    );
    const promptInput =
      conversationLines.length > 0
        ? `${conversationLines.join('\n')}\nUser: ${message}`
        : message;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: promptInput,
      system_instruction: SYSTEM_INSTRUCTION(language),
      store: false,
      generation_config: {
        thinking_level: 'low',
      },
    });

    const text = interaction.output_text?.trim().replace(/—/g, ', ');
    if (!text) {
      res.json({
        reply: generateOfflineReply(message, language),
        source: 'offline',
        reason: 'empty_response',
      });
      return;
    }

    res.json({
      reply: text,
      source: 'gemini',
    });
  } catch (err) {
    console.error('DOMIBOT Gemini error:', err instanceof Error ? err.message : 'unknown');
    res.json({
      reply: generateOfflineReply(message, language),
      source: 'offline',
      reason: 'upstream_error',
    });
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY?.trim() && process.env.GEMINI_API_KEY?.trim() !== 'MY_GEMINI_API_KEY'
    );
    res.json({ status: 'ok', geminiConfigured: hasKey });
  });

  app.post('/api/chat', handleChat);

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ghayah server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
