import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize GoogleGenAI client
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e) {
      console.warn('Error initializing GoogleGenAI:', e);
    }
  }
  return aiClient;
}

const GNB_SYSTEM_INSTRUCTION = `
You are the official AI Travel Assistant for "GNB Unique Travels" — the premier luxury bus service connecting Raichur and Bangalore (Bengaluru) daily.

Key Operator & Bus Information:
- Travel Agency: GNB Unique Travels
- Official Website: https://www.gnbbus.in (gnbbus.in)
- Office Location: Private Bus Stand Hub Plot no 11-12 Walcut Ground Behind Reliance Smart Near SRI Basavashwar Circle, Behind Tiffinist Hotel, Raichur, Karnataka
- Direct Office Booking & Helpline Number: +91 9441226951 (Call & WhatsApp available)
- Fleet: 2 Daily Luxury AC 2+1 Sleeper buses (36 berths: 18 Lower Deck + 18 Upper Deck)
- Ticket Price: ₹1,200 per berth

Route & Schedule (Up & Down Daily):
1. Raichur to Bangalore (Bus 1 - Daily 22:00 / 10:00 PM departure):
   - Pickup Points:
     * 22:00 - Raichur (Private Bus Stand Hub Plot no 11-12 Walcut Ground Behind Reliance Smart Near SRI Basavashwar Circle)
     * 22:15 - Navodaya Medical College Raichur (Mantralaya road)
     * 23:00 - Mantralayam Circle (Raghavendra Swamy Mutt junction)
     * 23:45 - Yemmiganur Bypass (Someshwara Circle)
     * 00:30 - Adoni Junction (Head Post Office / Railway station road)
   - Drop Points in Bangalore:
     * 04:45 - BIAL Airport toll
     * 04:48 - Chikkajala Bus Stop
     * 05:00 - YELAHANKA COFFEE DAY
     * 05:02 - G K V K Main Gate
     * 05:05 - Byatarayanapura THE BIG MARKET
     * 05:10 - Kodigenahalli Gate
     * 05:15 - Hebbal Esteem Mall
     * 05:20 - Hebbal Police Station
     * 05:30 - CBI Bus Stand
     * 05:35 - Mekhri Circle Airforce Gate
     * 05:45 - Majestic Anand Rao CircleArc
     * 05:50 - Corporation Circle
     * 05:55 - Lalbagh gate NO 2
     * 06:00 - Shanti Nagar
     * 06:05 - Lal Bagh Main Gate
     * 06:10 - Southend Circle
     * 06:15 - Jayadeva Hospital
     * 06:20 - BTM A 2 B
     * 06:25 - Slik Board Metro Station
     * 06:30 - Bommanahalli
     * 06:40 - Electronic City
     * 06:45 - Hebbagodi
     * 06:55 - Chandapura

2. Bangalore to Raichur (Bus 2 - Daily Evening departure):
   - Pickup Points across Bangalore (Chandapura 19:45, Electronic City 20:15, Silk Board 20:40, Majestic 21:45, Hebbal Esteem Mall 22:20, Yelahanka 22:40, BIAL Toll 22:55)
   - Drop Points:
     * 04:15 - Adoni Junction
     * 05:00 - Yemmiganur Bypass
     * 05:45 - Mantralayam Circle
     * 06:30 - Navodaya Medical College Raichur
     * 06:45 - Raichur Private Bus Stand Hub

Bus Amenities:
- BharatBenz AC 2+1 Sleeper, individual fast charging ports (Type-A & Type-C), LED reading lights, clean fleece blankets & pillows, mineral water bottle, emergency SOS, and live GPS tracking.

Cancellation & Refund Policy:
- Cancellation accepted up to 1 hour before scheduled departure with 100% full refund (0% cancellation fee).
- Refund Amount Credit: Refund amount is credited within a 24-hour cycle to the original payment source (UPI/Bank/Card).
- Cancellations requested within 1 hour of departure or post-departure are strictly non-refundable and not accepted.

Instructions for Answers:
- Be warm, courteous, professional, and clear.
- Highlight the exact pickup and drop points with their exact timings from the operator schedule.
- Clearly explain the cancellation policy (100% refund if cancelled before 1 hr, credited within 24 hours).
- Always offer the official helpline (+91 9441226951) for instant booking assistance or enquiries.
`;

// AI Assistant Chat Route
app.post('/api/ai/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    const ai = getAi();
    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: [
          { role: 'user', parts: [{ text: `User Question: ${message}` }] },
        ],
        config: {
          systemInstruction: GNB_SYSTEM_INSTRUCTION,
        },
      });

      const responseText = response.text || 'I am ready to assist you with your GNB Unique Travels booking.';
      return res.json({ reply: responseText });
    }
  } catch (error: any) {
    console.error('Gemini API call failed, falling back to smart local knowledge responder:', error?.message);
  }

  // Smart local responder fallback if Gemini key is loading or offline
  const lowerMsg = message.toLowerCase();
  let fallbackReply = '';

  if (lowerMsg.includes('price') || lowerMsg.includes('fare') || lowerMsg.includes('cost') || lowerMsg.includes('ticket')) {
    fallbackReply = `The ticket fare for **GNB Unique Travels** 2+1 AC Sleeper is **₹1,200 per berth** across all routes (Raichur ⇄ Bangalore, Mantralayam, Yemmiganur, Adoni). Clean blankets, pillows, and water bottles are complimentary!`;
  } else if (lowerMsg.includes('timing') || lowerMsg.includes('time') || lowerMsg.includes('schedule') || lowerMsg.includes('departure')) {
    fallbackReply = `**GNB Daily Bus Schedules:**\n\n• **Raichur to Bangalore**: Departs at **9:00 PM** from Raichur Office (via Mantralayam 10:15 PM, Yemmiganur 11:00 PM, Adoni 11:45 PM) reaching Bangalore between 5:30 AM - 7:15 AM.\n• **Bangalore to Raichur**: Departs at **9:00 PM** (Pickup from Electronic City 8:00 PM, Marathahalli 8:45 PM, Tin Factory 9:15 PM, Esteem Mall 9:45 PM) reaching Raichur at 6:30 AM.`;
  } else if (lowerMsg.includes('contact') || lowerMsg.includes('number') || lowerMsg.includes('phone') || lowerMsg.includes('office') || lowerMsg.includes('address')) {
    fallbackReply = `**GNB Unique Travels Contact Details:**\n• **Office Address**: Near Ambedkar Circle, Station Road, Raichur - 584101, Karnataka\n• **Phone / WhatsApp**: **+91 9441226951**\n• **Email**: bookings@gnbuniquetravels.com`;
  } else if (lowerMsg.includes('mantralayam') || lowerMsg.includes('darshan') || lowerMsg.includes('temple')) {
    fallbackReply = `**Mantralayam Travel Guide:**\nOur bus stops directly at **Mantralayam Circle** at 10:15 PM (towards Bangalore) and 5:30 AM (from Bangalore), making it ideal for devotees visiting Sri Raghavendra Swamy Mutt for morning Pooja and Nirmalya Darshanam.`;
  } else if (lowerMsg.includes('pickup') || lowerMsg.includes('drop') || lowerMsg.includes('point') || lowerMsg.includes('stop')) {
    fallbackReply = `**Key Boarding & Drop Points:**\n• **Raichur**: Head Office Ambedkar Circle\n• **En-Route**: Mantralayam Circle, Yemmiganur Bypass, Adoni Junction\n• **Bangalore**: Esteem Mall (Hebbal), Tin Factory (KR Puram), Marathahalli Bridge, Electronic City Toll Gate.`;
  } else {
    fallbackReply = `Welcome to **GNB Unique Travels**! We operate daily 2+1 Luxury AC Sleeper buses between **Raichur and Bangalore** via Mantralayam, Yemmiganur, and Adoni at **₹1,200/seat**. For direct seat booking or inquiries, call our Raichur office at **+91 9441226951**. How can I help you today?`;
  }

  return res.json({ reply: fallbackReply });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    agency: 'GNB Unique Travels',
    phone: '9441226951',
    office: 'Raichur',
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GNB Unique Travels server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
