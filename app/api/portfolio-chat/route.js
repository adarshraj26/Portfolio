import { NextResponse } from "next/server";

const GEMINI_KEY = process.env.GEMINI_API_KEY;

const SYSTEM_CONTEXT = `You are an AI assistant for Adarsh Raj's developer portfolio. Answer questions about Adarsh concisely and helpfully.

About Adarsh Raj:
- Full Stack Developer & AI Builder specializing in React, Next.js, Node.js, TypeScript, MongoDB, AWS DynamoDB/Lambda, and Python AI/ML
- MCA graduate from Pimpri Chinchwad University, Pune (2023–2025); BCA from Trident Academy (2020–2023)
- Immediate joiner, open to full-time SWE / Full Stack / AI Engineering roles
- Based in India
- Contact: contact.adarshraj26@gmail.com | GitHub: github.com/adarshraj26 | LinkedIn: linkedin.com/in/adarsh-raj26

Experience:
1. Software Developer Intern at Flying Devs (May 2025 – Dec 2025, Jamshedpur): Built React.js + AWS DynamoDB features (+15% user engagement, -20% data retrieval latency, 2+ production modules).
2. Software Developer Intern at HashedBit Innovations (Apr 2024 – Aug 2024, Pune): Built reusable React UI components (+30% dev velocity), Node.js/Express.js REST APIs, MongoDB & PostgreSQL integrations.

Projects:
1. Multilingual Complaint Auto-Routing System: Local-first, offline AI/ML platform automating municipal complaint classification (93.3% accuracy), resolution ETA forecasting (MAE ~2.25 days), and multi-factor smart officer routing. Tech: Python, Streamlit, Scikit-learn, Hugging Face (Whisper, 384-d sentence-transformers, FAISS). Live at: complaint-auto-routing-system.streamlit.app
2. SensAI – AI Career Coach: AI career platform with mock interviews, resume generation, career insights. Tech: React, Next.js, Gemini AI, Prisma, Tailwind CSS. Live at: sensai-ebon-five.vercel.app
3. JobTracker – Application Tracker: Full-stack job tracking dashboard with analytics and document management. Tech: React, TypeScript, Node.js, Express.js, MongoDB. Live at: application-manager-brown.vercel.app
4. Hirrd – Job Portal: Full-stack job portal connecting seekers with employers. Tech: React, Node.js, MongoDB, Tailwind CSS. Live at: hirrd-ashy.vercel.app
5. AI Email Generator & Sender: AI email generation tool with multi-recipient delivery. Tech: React, Node.js, Gemini AI, Gmail SMTP.
6. Genius – AI SaaS Platform: Multi-format AI content generation. Tech: Next.js, React, Prisma, OpenAI API.
7. Car Rental Platform: Serverless car rental platform. Tech: React, Node.js, AWS Lambda, AWS DynamoDB.
8. Alumni ChatApp: Mobile chat app for college alumni. Tech: Flutter, Dart, Firebase.

Skills: React.js, Next.js, TypeScript, JavaScript, Node.js, Express.js, REST APIs, MongoDB, MySQL, PostgreSQL, DynamoDB, Prisma, Tailwind CSS, Flutter, Dart, Firebase, Python, Streamlit, Scikit-learn, Hugging Face, FAISS, PyTorch, AWS (EC2, S3, Lambda, DynamoDB), Gemini AI, OpenAI API, Git, GitHub, CI/CD, Linux, C++, Java, Figma.
Achievements: Smart India Hackathon 2022, Smart Odisha Hackathon 2022, Flipkart Grid 6.0 Round 2 Qualifier, Hackathon Coordinator.

Keep answers concise (2-4 sentences max). Never fabricate details not listed above.`;

const ADARSH_SKILLS = [
  { label: "React.js",     keys: ["react", "reactjs", "react.js", "frontend", "spa"] },
  { label: "Next.js",      keys: ["next", "nextjs", "next.js", "ssr", "app router"] },
  { label: "TypeScript",   keys: ["typescript", "ts"] },
  { label: "JavaScript",   keys: ["javascript", "js", "es6"] },
  { label: "Node.js",      keys: ["node", "nodejs", "node.js", "backend"] },
  { label: "Express.js",   keys: ["express", "expressjs", "rest", "api"] },
  { label: "MongoDB",      keys: ["mongodb", "mongo", "nosql"] },
  { label: "PostgreSQL",   keys: ["postgres", "postgresql", "sql", "mysql", "prisma"] },
  { label: "AWS",          keys: ["aws", "lambda", "dynamodb", "s3", "ec2", "cloud", "serverless"] },
  { label: "Python",       keys: ["python", "streamlit"] },
  { label: "AI / ML",      keys: ["ai", "ml", "llm", "gemini", "openai", "nlp", "rag", "hugging face", "scikit", "pytorch", "faiss"] },
  { label: "Tailwind CSS", keys: ["tailwind", "css", "ui", "responsive"] },
  { label: "Git & CI/CD",  keys: ["git", "github", "ci/cd", "agile", "scrum"] },
];

const ADARSH_PROJECTS = [
  {
    name: "Multilingual Complaint Auto-Routing System",
    keys: ["python", "ml", "ai", "nlp", "scikit", "hugging face", "faiss", "streamlit", "model", "embedding"],
    why: "93.3% priority accuracy, MAE ~2.25 days ETA prediction, 384-d FAISS semantic routing.",
  },
  {
    name: "SensAI – AI Career Coach",
    keys: ["next", "react", "gemini", "ai", "prisma", "postgres", "tailwind", "llm", "full stack", "fullstack"],
    why: "Next.js + Gemini AI + Prisma platform with mock interviews and resume generation.",
  },
  {
    name: "JobTracker – Application Tracker",
    keys: ["typescript", "react", "node", "express", "mongodb", "rest", "api", "dashboard", "full stack"],
    why: "TypeScript + MERN full-stack dashboard with real-time analytics.",
  },
  {
    name: "Car Rental Platform",
    keys: ["aws", "lambda", "dynamodb", "serverless", "cloud", "react", "node"],
    why: "Serverless AWS Lambda + DynamoDB backend paired with React frontend.",
  },
  {
    name: "Hirrd – Job Portal",
    keys: ["react", "node", "mongodb", "tailwind", "portal", "search", "auth"],
    why: "Role-based full-stack MERN platform with smart search and application workflows.",
  },
];

function analyzeJdFallback(jdText) {
  const lower = jdText.toLowerCase();

  const matchedSkills = ADARSH_SKILLS
    .filter((s) => s.keys.some((k) => lower.includes(k)))
    .map((s) => s.label);

  const scoredProjects = ADARSH_PROJECTS
    .map((p) => ({
      ...p,
      hits: p.keys.filter((k) => lower.includes(k)).length,
    }))
    .sort((a, b) => b.hits - a.hits);

  const relevantProjects = scoredProjects
    .filter((p) => p.hits > 0)
    .slice(0, 3);

  if (relevantProjects.length === 0) {
    relevantProjects.push(scoredProjects[0], scoredProjects[1]);
  }

  const rawScore = 62 + Math.min(matchedSkills.length * 4, 28) + Math.min(relevantProjects[0]?.hits * 2 || 0, 8);
  const matchScore = Math.min(rawScore, 96);

  const verdict =
    matchScore >= 85
      ? "Strong Fit — Directly aligns with Adarsh's core full-stack & AI experience."
      : matchScore >= 72
        ? "Good Fit — Solid overlap across web engineering, APIs, and cloud/AI workflows."
        : "Transferable Fit — Strong React/Node/Python fundamentals with rapid ramp-up.";

  const highlights = [
    "2 SWE internships: Flying Devs (React + AWS DynamoDB, +15% engagement, -20% latency) & HashedBit (+30% UI velocity).",
    "MCA Graduate (2023–2025) with 10+ shipped full-stack & AI applications.",
  ];

  if (matchedSkills.length > 0) {
    highlights.unshift(`Direct match on ${matchedSkills.slice(0, 5).join(", ")}.`);
  }

  return {
    matchScore,
    verdict,
    matchedSkills: matchedSkills.length ? matchedSkills : ["React.js", "Node.js", "Full Stack"],
    relevantProjects: relevantProjects.map((p) => ({ name: p.name, why: p.why })),
    highlights,
  };
}

export async function POST(req) {
  const body = await req.json();

  // ── JD Matcher mode ──
  if (body?.mode === "jd-match") {
    const jd = String(body.jd ?? "").trim();
    if (jd.length < 15) {
      return NextResponse.json({ error: "Please paste a longer job description." }, { status: 400 });
    }

    try {
      if (!GEMINI_KEY) throw new Error("No key");

      const prompt = `${SYSTEM_CONTEXT}

Evaluate how well Adarsh Raj matches this Job Description. Return STRICT JSON only (no markdown fences) with keys:
{
  "matchScore": number (60-97),
  "verdict": string (1 crisp sentence),
  "matchedSkills": string[] (max 8 exact matching skills Adarsh has),
  "relevantProjects": [{"name": string, "why": string}] (2-3 projects),
  "highlights": string[] (2-3 concise bullet points tying his internships/projects to the JD)
}

Job Description:
${jd.slice(0, 3000)}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.3, maxOutputTokens: 450 },
          }),
        }
      );
      const data = await res.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      const cleaned = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      if (typeof parsed.matchScore !== "number") throw new Error("Invalid JSON");
      return NextResponse.json({ match: parsed });
    } catch {
      return NextResponse.json({ match: analyzeJdFallback(jd) });
    }
  }

  // ── Standard Chat mode ──
  const { messages } = body;
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
  }

  const userMessage = messages[messages.length - 1]?.content ?? "";

  try {
    if (!GEMINI_KEY) throw new Error("No key");

    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    if (contents[0]?.role === "user") {
      contents[0].parts[0].text = `${SYSTEM_CONTEXT}\n\nUser question: ${contents[0].parts[0].text}`;
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          generationConfig: { temperature: 0.5, maxOutputTokens: 256 },
        }),
      }
    );
    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    if (!reply) throw new Error("empty");
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: buildFallback(userMessage) });
  }
}

function buildFallback(msg) {
  const lower = msg.toLowerCase();
  if (/project|built|work|portfolio/.test(lower))
    return "Adarsh has built 10+ projects including the Multilingual Complaint Auto-Routing System (93.3% accuracy), SensAI (AI career coach), JobTracker, and Hirrd. Check the Projects section or click Architecture on any card!";
  if (/skill|tech|stack|language|framework/.test(lower))
    return "Adarsh works with React, Next.js, TypeScript, Node.js, AWS (Lambda, DynamoDB), Python, MongoDB, and AI/ML tools like Gemini, Hugging Face, Scikit-learn, and FAISS.";
  if (/hire|available|freelance|contact|reach/.test(lower))
    return "Adarsh is an immediate joiner open to full-time SWE, Full Stack, and AI roles! Use Recruiter Mode in the navbar or reach out via Contact.";
  if (/experience|background|about|intern/.test(lower))
    return "Adarsh completed his MCA (2023–2025) and interned at Flying Devs (React + AWS DynamoDB, +15% engagement) and HashedBit Innovations (React + Node/Express, +30% dev velocity).";
  return "I can answer questions about Adarsh's projects, internships, skills, and availability — or switch to the Match JD tab to evaluate fit for a specific role!";
}
