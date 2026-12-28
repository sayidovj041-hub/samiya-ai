SAMIYA AI — Gemini asosidagi serverli loyiha

XAVFSIZLIK

- API kalitini hech kimga yubormang.
- API kalitini HTML yoki JavaScript ichiga yozmang.
- Haqiqiy API kalitini GitHub'ga yuklamang.
- ".env" faylini ommaga ulashmang.

ISHGA TUSHIRISH

Node.js 18 yoki undan yangi versiya kerak.

1. "npm install"
2. ".env.example" faylidan ".env" nusxa oling.
3. ".env" ichiga Gemini API kalitingizni kiriting.
4. "npm start"
5. Brauzerda "http://localhost:3000" ni oching.

DEPLOY

Loyihani Node.js qo‘llaydigan hostingga joylang.

Start command: "npm start"

Hostingdagi Environment Variables bo‘limiga quyidagilarni kiriting:

- "GEMINI_API_KEY" — Gemini API kalitingiz.
- "GEMINI_MODEL" — foydalaniladigan Gemini model nomi.

API kaliti faqat serverda saqlanadi.

ESLATMA

Samiya AI Google Gemini API orqali javob beradi. API ishlashi uchun Google AI Studio'dan olingan kalit va API foydalanish imkoniyati kerak.
