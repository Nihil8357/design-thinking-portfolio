import { NextResponse } from 'next/server';
import knowledgeBase from '@/data/chatbot-knowledge.json';

function getBotResponse(userMessage) {
  const msg = userMessage.toLowerCase().trim();

  // Greeting handling
  const greetings = ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste'];
  if (greetings.some((g) => msg.includes(g))) {
    return `Hello! I'm the Ask Bala AI assistant. I can answer questions about Prof. Bala Ramadurai, Design Thinking, workshops, research, and more. What would you like to know?`;
  }

  // Thanks handling
  if (msg.includes('thank') || msg.includes('thanks') || msg.includes('great')) {
    return `You're welcome! Feel free to ask anything else about Design Thinking, workshops, or research. Happy to help!`;
  }

  // Score each FAQ by keyword match count
  let bestMatch = null;
  let bestScore = 0;

  for (const faq of knowledgeBase.faqs) {
    let score = 0;
    for (const keyword of faq.keywords) {
      if (msg.includes(keyword.toLowerCase())) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = faq;
    }
  }

  if (bestMatch && bestScore >= 1) {
    return bestMatch.answer;
  }

  return knowledgeBase.fallback;
}

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
    }

    const trimmed = message.trim().slice(0, 500);
    const response = getBotResponse(trimmed);

    // Slight artificial delay for realism
    await new Promise((resolve) => setTimeout(resolve, 400));

    return NextResponse.json({ reply: response });
  } catch (error) {
    return NextResponse.json({ error: 'Could not process your message.' }, { status: 500 });
  }
}
