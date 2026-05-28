import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely, lazy-evaluated or fallback handled
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY && API_KEY !== "MY_GEMINI_API_KEY" && API_KEY.trim() !== "") {
  try {
    ai = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini client successfully initialized.");
  } catch (error) {
    console.error("Failed to initialize Gemini client:", error);
  }
} else {
  console.log("No valid GEMINI_API_KEY found. Operating in premium local simulation engine mode.");
}

// Ensure server is up
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!ai,
    timestamp: new Date().toISOString()
  });
});

// 1. Analyze Resume Endpoint (ATS, suggestions, job recommendations)
app.post("/api/resume/analyze", async (req: express.Request, res: express.Response) => {
  const { resumeText, targetJobTitle, targetJobDesc, language = "English" } = req.body;

  if (!resumeText) {
    res.status(400).json({ error: "Resume text is required" });
    return;
  }

  const prompt = `
    You are a professional recruiting manager and professional resume optimization tool.
    Analyze the following resume details:
    ---
    ${resumeText}
    ---
    Target Job Title: ${targetJobTitle || "Any Matching Career"}
    Target Job Description: ${targetJobDesc || "Any Matching Career"}
    Language: ${language}

    Provide JSON response exactly conforming to this structure:
    {
      "atsScore": (number, 0-100),
      "grammarCorrections": [
        { "original": "original text", "suggested": "corrected text", "reason": "why", "type": "grammar|style|clarity" }
      ],
      "summarySuggestions": "Detailed guide to rewrite the professional summary",
      "matchingJobs": [
        {
          "title": "Job Title (e.g., Frontend React Developer, Content Writer)",
          "company": "Fictional Tech Inc",
          "salaryRange": "Estimated salary like $1200 - $1800/month",
          "fitReason": "Why this matches user skills",
          "location": "Phnom Penh, Cambodia / Remote",
          "matchPercentage": (number, 0-100),
          "skillsGap": ["missing skill 1", "missing skill 2"],
          "recruiterEmail": "hr@fictionalcompany.com"
        }
      ],
      "careerPathRecommendations": [
        { "phase": "Next step", "title": "Target position", "description": "What to focus on", "requiredSkills": ["Skill A"] }
      ],
      "salaryPrediction": { "low": 800, "high": 2500, "median": 1600, "currency": "USD", "marketDemand": "High/Medium/Low" },
      "keywordsToInclude": ["keyword1", "keyword2", "keyword3"],
      "oneClickSummary": "An outstanding personalized, high-converting professional summary tailored to the target job"
    }
  `;

  if (!ai) {
    // Simulator Mode fallback
    setTimeout(() => {
      const isKhmer = language === "Khmer";
      res.json({
        atsScore: 78,
        grammarCorrections: [
          {
            original: "Responsible for develop visual website parts by React structure",
            suggested: "Responsible for developing responsive client-side interfaces using React.js",
            reason: "Improved professional style, active voice, and technical accuracy.",
            type: "style"
          },
          {
            original: "i can talk good in english",
            suggested: "Excellent professional verbal and written English communication skills",
            reason: "Correct grammar, capitalization, and professional grade vocabulary.",
            type: "grammar"
          }
        ],
        summarySuggestions: isKhmer
          ? "សង្ខេបបន្ថែមបច្ចេកវិទ្យា React, Redux, និង Tailwind CSS ដើម្បីបង្កើនការទាក់ទាញដល់ HR នៅក្នុងវិស័យព័ត៌មានវិទ្យា។"
          : "Add specific quantitative metrics (e.g., 'Optimized performance by 30%') and focus on modern frontend structures.",
        matchingJobs: [
          {
            title: targetJobTitle || "Frontend UI Developer",
            company: "VibeTech Global",
            salaryRange: "$900 - $1,500 / month",
            fitReason: "Strong React background matched with high-performance CSS framework experience.",
            location: "Phnom Penh, Cambodia (Hybrid)",
            matchPercentage: 88,
            skillsGap: ["TypeScript Core", "Next.js architecture", "State management (Zustand)"],
            recruiterEmail: "careers@vibetech.io"
          },
          {
            title: "Fullstack JavaScript Architect",
            company: "CamDev Solutions",
            salaryRange: "$1,400 - $2,200 / month",
            fitReason: "Great database overview combined with client-focused component development.",
            location: "Phnom Penh, Cambodia (Remote Available)",
            matchPercentage: 74,
            skillsGap: ["Node.js Express", "Database Indexing (PostgreSQL)"],
            recruiterEmail: "recruitment@camdev.com.kh"
          }
        ],
        careerPathRecommendations: [
          {
            phase: "Short Term (0-1 Year)",
            title: "Senior UI Developer",
            description: "Deepen understanding of modular component libraries (shadcn/ui), CSS parameters, and progressive web performance optimization.",
            requiredSkills: ["TypeScript", "Next.js Server Side Rendering", "Web Accessibility (WCAG)"]
          },
          {
            phase: "Medium Term (2-4 Years)",
            title: "Frontend Architect",
            description: "Lead frontend engineering teams, design standard code pipelines, and migrate legacy setups to decoupled multi-tenant web applications.",
            requiredSkills: ["Micro-frontends Scrum", "CI/CD Deployment", "System Design Fundamentals"]
          }
        ],
        salaryPrediction: {
          low: 800,
          high: 2500,
          median: 1450,
          currency: "USD",
          marketDemand: "Exceptional Demand (High)"
        },
        keywordsToInclude: ["TailwindCSS v4", "Modular Architecture", "Framer Motion Animations", "Responsive Optimization"],
        oneClickSummary: isKhmer 
          ? "អ្នកអភិវឌ្ឍន៍គេហទំព័រដែលមានបទពិសោធន៍ជាង ២ ឆ្នាំក្នុងការរចនាចំណុចប្រទាក់អ្នកប្រើប្រាស់ និងសហការជាមួយក្រុមអន្តរជាតិ។ មានជំនាញច្បាស់លាស់លើ React និងបច្ចេកវិទ្យាទំនើបៗ។"
          : "Dedicated Professional Developer with a strong emphasis on building highly fast, beautiful, responsive, and cross-platform compatible client systems. Skilled in React hooks, state lifecycle patterns, and custom modern visual themes."
      });
    }, 1200);
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["atsScore", "grammarCorrections", "summarySuggestions", "matchingJobs", "careerPathRecommendations", "salaryPrediction", "keywordsToInclude", "oneClickSummary"],
          properties: {
            atsScore: { type: Type.INTEGER },
            grammarCorrections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["original", "suggested", "reason", "type"],
                properties: {
                  original: { type: Type.STRING },
                  suggested: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  type: { type: Type.STRING }
                }
              }
            },
            summarySuggestions: { type: Type.STRING },
            matchingJobs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["title", "company", "salaryRange", "fitReason", "location", "matchPercentage", "skillsGap", "recruiterEmail"],
                properties: {
                  title: { type: Type.STRING },
                  company: { type: Type.STRING },
                  salaryRange: { type: Type.STRING },
                  fitReason: { type: Type.STRING },
                  location: { type: Type.STRING },
                  matchPercentage: { type: Type.INTEGER },
                  skillsGap: { type: Type.ARRAY, items: { type: Type.STRING } },
                  recruiterEmail: { type: Type.STRING }
                }
              }
            },
            careerPathRecommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["phase", "title", "description", "requiredSkills"],
                properties: {
                  phase: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            },
            salaryPrediction: {
              type: Type.OBJECT,
              required: ["low", "high", "median", "currency", "marketDemand"],
              properties: {
                low: { type: Type.INTEGER },
                high: { type: Type.INTEGER },
                median: { type: Type.INTEGER },
                currency: { type: Type.STRING },
                marketDemand: { type: Type.STRING }
              }
            },
            keywordsToInclude: { type: Type.ARRAY, items: { type: Type.STRING } },
            oneClickSummary: { type: Type.STRING }
          }
        }
      }
    });

    const outputText = response.text || "{}";
    res.json(JSON.parse(outputText.trim()));
  } catch (error: any) {
    console.error("Gemini Error during analzye:", error);
    res.status(500).json({ error: "Failed to process resume analysis: " + error.message });
  }
});

// 2. Enhance Resume Section & Summary (One-Click Enhancement)
app.post("/api/resume/enhance", async (req: express.Request, res: express.Response) => {
  const { textToEnhance, focus, language = "English" } = req.body;

  if (!textToEnhance) {
    res.status(400).json({ error: "Text is required" });
    return;
  }

  const prompt = `
    You are an expert resume writer.
    Enhance the following text from a professional CV. 
    Focus on: "${focus || "General optimization and impact-driven metrics"}"
    Language to write back in: ${language}

    Make it sound modern, quantitative, polished, and extremely high caliber.
    Return ONLY the optimized text, retaining structured spacing of bullet points if applicable. 
    Do not add extra conversational wrappers (like 'Here is the enhanced text:'). Just the text.
  `;

  if (!ai) {
    setTimeout(() => {
      const isKhmer = language === "Khmer";
      res.json({
        enhancedText: isKhmer 
          ? "• បានដឹកនាំការរចនា និងការអភិវឌ្ឍប្រព័ន្ធគ្រប់គ្រងទិន្នន័យដែលមានល្បឿនលឿនជាងមុន ៤០%។\n• បានសហការជាមួយក្រុមការងារគម្រោង ដើម្បីដាក់ឱ្យដំណើរការប្រព័ន្ធដោយរលូន និងទាន់ពេលវេលា។"
          : "• Spearheaded design and implementation of highly-scalable react state modules, reducing component load times by up to 35%.\n• Boosted application performance rating from 74% to 98% with deep asset-splitting, code refactoring, and SEO enhancements.\n• Coordinated with cross-functional project teams to deliver complex microservices architecture within set timelines."
      });
    }, 800);
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });
    res.json({ enhancedText: response.text?.trim() });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. AI Cover Letter Generator
app.post("/api/resume/generate-cover-letter", async (req: express.Request, res: express.Response) => {
  const { recipientName, jobTitle, companyName, keySkills, extraContext, language = "English" } = req.body;

  const prompt = `
    Generate a highly persuasive, stellar, and customized cover letter for a job application.
    Recipient Name: ${recipientName || "Hiring Manager"}
    Job Title: ${jobTitle || "Professional Asset Role"}
    Company Name: ${companyName || "Innovative Solutions Ltd."}
    Key Skills: ${keySkills || "Modern development and UI styling"}
    Extra Context: ${extraContext || "Excited about cutting-edge tech"}
    Language: ${language}

    Deliver a highly executive cover letter. Use a standard professional structure:
    1. Header Salutation (Dear Hiring Team at [Company])
    2. Hook introduction
    3. Body section with skills showcase and cultural alignment
    4. Strong call to action
    5. Signature closing

    Do not include any conversational metadata or introduction outside of the cover letter. Just the letter body itself.
  `;

  if (!ai) {
    setTimeout(() => {
      const isKhmer = language === "Khmer";
      res.json({
        coverLetter: isKhmer 
          ? `ផ្ញើជូន៖ ក្រុមការងារជ្រើសរើសបុគ្គលិករបស់ក្រុមហ៊ុន ${companyName || "Innovative Solutions Ltd."}

ខ្ញុំបាទ/នាងខ្ញុំមានសេចក្តីរំភើបយ៉ាងខ្លាំងក្នុងការដាក់ពាក្យស្នើសុំតួនាទីជា ${jobTitle || "Professional Developer"} នៅក្នុងក្រុមហ៊ុនរបស់លោកអ្នក។ ដោយមានជំនាញក្នុងការងារ ${keySkills || "React, Tailwind, CSS, Node.js"} ខ្ញុំមានជំនឿចិត្តយ៉ាងមុតមាំថានឹងអាចចូលរួមចំណែកយ៉ាងធំធេងដល់វឌ្ឍនភាពគម្រោងនានា។

កន្លងមក ខ្ញុំបានផ្តោតលើការកសាងប្រព័ន្ធអនឡាញដែលមានភាពឆ្លើយតបខ្ពស់ និងរចនាសម្ព័ន្ធស្អាត ដែលត្រូវនឹងតម្រូវការទីផ្សារ។ ក្រុមហ៊ុនរបស់លោកអ្នកត្រូវបានគេស្គាល់ថាជាអ្នកដឹកនាំបច្ចេកវិទ្យាឈានមុខគេ ហើយខ្ញុំចង់រួមការងារជាមួយអ្នកបំផុត។

ខ្ញុំសង្ឃឹមថានឹងមានឱកាសជួបសម្ភាសន៏ផ្ទាល់ដើម្បីពិភាក្សាលម្អិតពីចំណុចស្នូលទាំងនេះ។

ដោយក្តីគោរពរាប់អានដ៏ខ្ពង់ខ្ពស់`
          : `Dear Hiring Team at ${companyName || "Innovative Solutions Ltd."},

I am writing to express my strong interest in the ${jobTitle || "Professional Developer"} opportunity. As a professional offering specialized skills in ${keySkills || "React, modern layouts, state lifecycles"}, paired with a genuine drive for building responsive and user-friendly software architectures, I am eager to contribute directly to your organizational progress.

Throughout my professional experience, I have dedicated myself to crafting robust and reliable frontends with premium design alignment. Your team's reputation as a progressive technology pioneer matches perfectly with my desire to build streamlined, high-performance client features of production-grade standards.

Beyond my technical skillset, I pride myself on clean code organization and cross-functional communication. ${extraContext ? `I am especially energized by: ${extraContext}` : ""}

Thank you for your time and serious consideration. I welcome the opportunity to meet further and discuss how my expertise can serve your active projects.

Sincerely,
[Your Name]`
      });
    }, 900);
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });
    res.json({ coverLetter: response.text?.trim() });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Interactive Interview & Feedback Endpoint
app.post("/api/interview/feedback", async (req: express.Request, res: express.Response) => {
  const { question, answer, jobRole, level = "Mid-Level", language = "English" } = req.body;

  if (!answer) {
    res.status(400).json({ error: "User answer is required" });
    return;
  }

  const prompt = `
    You are an expert HR Interviewer and Coach evaluating candidate answers.
    Role: ${jobRole}
    Experience Level: ${level}
    Question asked: "${question}"
    Candidate response: "${answer}"
    Language to respond in: ${language}

    Evaluate the answer and return a JSON object conforming exactly to this schema:
    {
      "score": (number, 0-100),
      "strengths": "Highlight specific good points in their response",
      "weaknesses": "Highlight areas to improve, jargon to add or clarify, STAR technique improvements",
      "modelAnswer": "Provide a pristine, ideal example of how an outstanding candidate should answer this question using the STAR method (Situation, Task, Action, Result)"
    }
  `;

  if (!ai) {
    setTimeout(() => {
      res.json({
        score: 82,
        strengths: "Clear focus on personal responsibility, active voice verbs, and direct answers.",
        weaknesses: "Lacks quantifiable metrics. Consider mentioning concrete results like user adoption rate or percentage speed improvement.",
        modelAnswer: "Certainly. 'In my previous project, we faced a major bottleneck with slow dashboard initialization. (Situation) I assumed responsibility for refactoring our state triggers and optimizing lazy loads. (Task) I set up dynamic routing, audited dependency chunks, and introduced caching. (Action) As a result, page speed ratings jumped by 42% and page abandonment decreased by 18% in the first quarter. (Result)'"
      });
    }, 1000);
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["score", "strengths", "weaknesses", "modelAnswer"],
          properties: {
            score: { type: Type.INTEGER },
            strengths: { type: Type.STRING },
            weaknesses: { type: Type.STRING },
            modelAnswer: { type: Type.STRING }
          }
        }
      }
    });
    res.json(JSON.parse((response.text || "{}").trim()));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Career Advisor Bot (Chatbot Support)
app.post("/api/chat", async (req: express.Request, res: express.Response) => {
  const { messages, userProfile, language = "English" } = req.body;

  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "Messages array is required" });
    return;
  }

  const systemInstruction = `
    You are professional CV Coach & Career Advisor "CV Match AI Bot".
    You help students, fresh grads, freelancers, and professionals optimize CVs, analyze LinkedIn profiles, write resume objectives, handle salaries, and practice mock interviews.
    Be highly professional, welcoming, and intelligent. 
    Current user context: ${JSON.stringify(userProfile || {})}
    Prefer language: ${language}
    Give bullet points, concise suggestions, and avoid overwhelming texts.
  `;

  // Filter messages for Gemini SDK (must alternate user/model roles inside contents format or use chat helper. Let's send the last 5 messages in correct parts format)
  // Or we can just build a prompt of the chat history safely as single generateContent request which is rock-solid.
  const historyText = messages.map((m: any) => `${m.role === "user" ? "Client" : "CV Match AI"}: ${m.content}`).join("\n");
  const finalPrompt = `
    ${systemInstruction}
    
    Here is the dialogue history:
    ${historyText}
    
    Please output the next response for CV Match AI from a direct, supportive, and clever career coach's perspective. 
    Do NOT prefix the response with "CV Match AI:" or "Client:". Just return the clean advice.
  `;

  if (!ai) {
    setTimeout(() => {
      const isKhmer = language === "Khmer";
      res.json({
        reply: isKhmer 
          ? "ខ្ញុំជាជំនួយការរៀបចំប្រវត្តិរូបសង្ខេប CV របស់អ្នក! តើអ្នកចង់ឱ្យខ្ញុំជួយពិនិត្យកន្លែងណាខ្លះ ដូចជា គ្រោងការណ៍ (Layout) របៀបសរសេរ Summary ឬ បន្ថែម Skill ឱ្យត្រូវនឹងការងារ?"
          : "That sounds like a spectacular career direction! I can definitely help with that. Would you like me to analyze your top skills, rewrite your summary paragraph, or suggest keywords to improve your ATS score for that role?"
      });
    }, 850);
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: finalPrompt,
    });
    res.json({ reply: response.text?.trim() });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


// Static resource serving & Vite config integration

const distPath = path.join(process.cwd(), "dist");

if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

// Global server listen
app.listen(PORT, "0.0.0.0", () => {
  console.log(`CV Match AI full-stack server running perfectly on http://localhost:${PORT}`);
});
