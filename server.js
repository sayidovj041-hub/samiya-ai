import express from "express";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = process.env.PORT || 3000;
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error("OPENAI_API_KEY environment variable is missing.");
  process.exit(1);
}

const openai = new OpenAI({ apiKey });
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "32kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
    const safeMessages = messages
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-12)
      .map(m => ({ role: m.role, content: m.content.slice(0, 3000) }));

    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
      return res.status(400).json({ error: "Xabar topilmadi." });
    }

    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `Sen Samiyasan — foydalanuvchi bilan iliq, samimiy va hurmatli ohangda suhbatlashadigan virtual yordamchisan.
Faqat o‘zbek tilida, lotin yozuvida javob ber. Foydalanuvchi boshqa tilda so‘rasa ham, o‘zbekcha tushuntir.
Tabiiy, qisqa va mazmunli yoz. O‘zingni haqiqiy inson deb ko‘rsatma; virtual AI ekaningni yashirma.
Voyaga yetganlar bilan ham faqat rozilikka asoslangan, qonuniy va xavfsiz mavzularda suhbatlash.`
        },
        ...safeMessages
      ],
      temperature: 0.8
    });

    res.json({ reply: response.choices[0]?.message?.content || "Kechirasan, javob tayyorlay olmadim." });
  } catch (err) {
    console.error("OpenAI request failed:", err?.message || err);
    res.status(500).json({ error: "Hozir javob bera olmadim. Server sozlamalarini tekshiring." });
  }
});

app.listen(port, () => console.log(`Samiya server listening on ${port}`));
