import { google } from '@ai-sdk/google';
import { streamText, convertToModelMessages } from 'ai';

export const maxDuration = 30; // Necessary for Vercel functions

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = await streamText({
    model: google('gemini-1.5-flash'), // Flash is fast and free-tier friendly
    system: `You are a high-protein, low-carb meal planner. 
             When a user asks for a recipe or a substitution, 
             prioritize ingredients like chicken, eggs, and greens. 
             Avoid heavy sugars or processed carbs.`,
    messages: convertToModelMessages(messages),
  });

  return result.toDataStreamResponse();
}