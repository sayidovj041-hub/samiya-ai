SAMIYA AI — serverli boshlang‘ich loyiha

XAVFSIZLIK:
- API kalitini chatga yubormang.
- API kalitini HTML/JavaScript ichiga yozmang.
- Hosting platformasida Environment Variables / Secrets bo‘limiga OPENAI_API_KEY nomi bilan kiriting.
- .env faylini ommaga ulashmang.

Ishga tushirish (Node.js 18+):
1. npm install
2. .env.example faylidan .env nusxa oling.
3. .env ichidagi OPENAI_API_KEY qiymatini o‘zingizning kalitingizga almashtiring.
4. npm start
5. Brauzerda http://localhost:3000 ni oching.

Deploy:
Loyihani Node.js qo‘llaydigan hostingga joylang. Start command: npm start.
Hosting sozlamalarida OPENAI_API_KEY va kerak bo‘lsa OPENAI_MODEL environment variable yarating.
Kalit hech qachon frontendga chiqmaydi.

Eslatma:
Bu starter real AI so‘rovlarini serverdan yuboradi. API ishlashi uchun OpenAI API billing/limit sozlangan bo‘lishi kerak.
