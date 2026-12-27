export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ยังไม่ได้ตั้งค่า GEMINI_API_KEY บน Vercel' });
  }

  try {
    const { type = 'dish', name = '', qty = 1, unit = 'จาน' } = req.body || {};
    if (!name.trim()) {
      return res.status(400).json({ error: 'กรุณาระบุชื่ออาหารหรือผลไม้' });
    }

    const prompt =
      type === 'fruit'
        ? `ประเมินโภชนาการผลไม้ไทย "${name}" ปริมาณ ${qty} ${unit} ตอบเป็น JSON object เท่านั้น: {"kcal":number,"carbs":number,"fiber":number,"sugarNote":"string","tip":"string"}`
        : `ประเมินโภชนาการอาหารไทย "${name}" 1 จาน ตอบเป็น JSON object เท่านั้น: {"kcal":number,"protein":number,"carbs":number,"fat":number,"sodium":"ต่ำ|ปานกลาง|สูง","allergens":["string"],"tip":"string"}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || `Gemini API Error (${response.status})`
      });
    }

    let text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    text = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(text);
    const result = Array.isArray(parsed) ? parsed[0] : parsed;
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: `แปลงผลลัพธ์ไม่สำเร็จ: ${err.message}` });
  }
}
