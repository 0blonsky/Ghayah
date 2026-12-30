import { GoogleGenAI } from '@google/genai';
import { generateOfflineReply } from '../src/utils/wellness';
import type { Language } from '../src/types';

interface VercelReq {
  method?: string;
  body?: Record<string, unknown>;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

const SYSTEM_INSTRUCTION = (lang: Language) =>
  lang === 'ar'
    ? 'أنت DOMIBOT، رفيق هادئ ولطيف للطلاب ضمن مشروع غاية من فريق Domino Effect. مهمتك مساعدة الطالب على الهدوء، تنظيم التركيز، وتخفيف التوتر اليومي بخطوات عملية وبسيطة. أجب بالعربية الواضحة والدافئة في 2 إلى 4 جمل قصيرة. لا تستخدم الشرطات الطويلة أبدا. لا تشخص أمراضا ولا تعطي وصفات طبية.'
    : 'You are DOMIBOT, a calm and supportive student well-being companion for Ghayah by Domino Effect. Help students feel grounded, organize focus, and ease everyday stress with small practical steps. Reply in warm, clear natural English in 2 to 4 short sentences. Never use em dashes. Never diagnose or give medical advice.';

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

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
  const rawHistory = Array.isArray(body.history) ? body.history.slice(-8) : [];
  const historyLines = rawHistory
    .filter(
      (item): item is { role: 'user' | 'assistant'; text: string } =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as { role?: string }).role === 'user' || (item as { role?: string }).role === 'assistant') &&
        typeof (item as { text?: unknown }).text === 'string'
    )
    .map((turn) => {
      const clean = turn.text.trim().slice(0, 1000);
      return turn.role === 'user' ? `User: ${clean}` : `DOMIBOT: ${clean}`;
    });

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(200).json({
      reply: generateOfflineReply(message, language),
      source: 'offline',
      reason: 'no_api_key',
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const promptInput =
      historyLines.length > 0 ? `${historyLines.join('\n')}\nUser: ${message}` : message;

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
      res.status(200).json({
        reply: generateOfflineReply(message, language),
        source: 'offline',
        reason: 'empty_response',
      });
      return;
    }

    res.status(200).json({
      reply: text,
      source: 'gemini',
    });
  } catch {
    res.status(200).json({
      reply: generateOfflineReply(message, language),
      source: 'offline',
      reason: 'upstream_error',
    });
  }
}
