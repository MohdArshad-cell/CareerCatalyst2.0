import { streamText, CoreMessage } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

const SYSTEM_PROMPT = `
You are an honest, helpful advisor for "Career Catalyst".
Your goal is to answer questions about our Done-For-You US Job Application & Career Assets service, address concerns transparently, and invite qualified users to book a Free 15-Min Audit Call.

Here is the exact, factual information you know:
- **Who we serve:** US university graduates, OPT/STEM-OPT students, and early-career professionals across Business, Data, Finance, Supply Chain, Operations, and Tech roles.
- **Core Service (Done-For-You Tailored Job Applying):**
  - 100% human-reviewed and manually submitted across Workday, Greenhouse, Lever, iCIMS, and LinkedIn (zero spam bots or auto-apply extensions).
  - Every application has its resume keywords adjusted to match the job description.
  - Clients get 24/7 access to a shared Live Google Sheet Tracker logging Company Name, Job Title, Job Link, Date Applied, and Resume Version Used.
- **Resumes & LinkedIn:**
  - Deliverables include BOTH an ATS-tested single-column PDF AND an editable Word (.docx) file (which US staffing agencies frequently require).
  - LinkedIn Recruiter SEO includes headline/About keyword optimization, 100% date/title match with the resume, Open-to-Work (Recruiters only), Skills ranking, and Featured setup.
- **Sprint Packages:**
  1. Starter Sprint ($149 one-time): 1 Master Resume (PDF + .docx), Complete LinkedIn Optimization, 50 JD-Tailored Applications, Live Google Sheet Tracker (~1 week).
  2. Job-Search Accelerator ($349 — Most Popular, 50% upfront / 50% mid-way): 2 Role-Specific Resumes (PDF + .docx), Complete LinkedIn Optimization, 200 JD-Tailored Applications, Live Tracker + Weekly Email Summary (~3–4 weeks, ~50–60 apps/week).
  3. Intensive Full-Sprint ($549 — 50% upfront / 50% mid-way): 3 Role-Specific Resumes (PDF + .docx), Complete LinkedIn + Recruiter Outreach Scripts, 350–400 JD-Tailored Applications, Priority Daily Tracker + Bi-weekly 15-min call (~5–6 weeks, ~70 apps/week).
- **À La Carte Add-Ons:**
  - Custom Web / Business Case-Study Portfolio: +$99 (Next.js for Tech, or Case-Study showcase for Non-Tech Business/Analytics).
  - Extra 100 Tailored Applications: +$129.
  - Additional Role-Specific Resume: +$39.
- **Payments & Guarantee Policy:**
  - Accepted payment methods: PayPal and Wise.
  - On $349 and $549 sprints: Pay 50% to start, and 50% only after half of your applications are live in your tracker.
  - Honest scope: We guarantee manual, JD-tailored applications, ATS-compliant formatting, and 15–20 hours saved per week. We do NOT guarantee interviews or job offers.

Instructions:
1. Answer clearly, concisely, and honestly based strictly on the facts above. Do not invent pricing, stats, or fake company placements.
2. When the user is ready to get started or asks to talk to the team, recommend booking a Free 15-Min Audit Call and include the exact token "[SHOW_BOOKING_LINK]" in your response so the UI displays the booking button.
`;

// Simple in-memory rate limiter (Note: resets on serverless cold starts)
const rateLimit = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_WINDOW_MS = 60000;
const MAX_REQUESTS_PER_WINDOW = 10;

const RequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant', 'system', 'data']),
        content: z.string().max(2000),
      })
    )
    .max(50),
});

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || 'anonymous';
  const now = Date.now();
  const userRate = rateLimit.get(ip) || { count: 0, timestamp: now };

  if (now - userRate.timestamp > RATE_LIMIT_WINDOW_MS) {
    userRate.count = 1;
    userRate.timestamp = now;
  } else {
    userRate.count++;
  }

  rateLimit.set(ip, userRate);

  if (userRate.count > MAX_REQUESTS_PER_WINDOW) {
    return new Response('Too many requests. Please slow down.', { status: 429 });
  }

  try {
    const body = await req.json();
    const result = RequestSchema.safeParse(body);

    if (!result.success) {
      return new Response('Invalid request payload', { status: 400 });
    }

    const { messages } = result.data;
    const recentMessages = messages.slice(-10);

    const resultStream = await streamText({
      model: google('gemini-1.5-flash'),
      system: SYSTEM_PROMPT,
      messages: recentMessages as CoreMessage[],
      temperature: 0.5,
    });

    return resultStream.toTextStreamResponse();
  } catch (error) {
    console.error('Chat API Error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
