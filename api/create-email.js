// file: /api/create-email.js

module.exports = (req, res) => {
  // Cho phép CORS từ mọi nguồn
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Xử lý pre-flight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Tạo một email ngẫu nhiên với domain mailsac.com
  const randomString = Math.random().toString(36).substring(2, 12);
  const email = `kling-buff-${randomString}@mailsac.com`;

  console.log(`Generated Mailsac email: ${email}`);

  // Trả về email dưới dạng JSON
  res.status(200).json({ email: email });
};
