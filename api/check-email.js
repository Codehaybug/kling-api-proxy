// file: /api/check-email.js
const axios = require('axios');

module.exports = async (req, res) => {
  // Cho phép CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Lấy API key từ Environment Variable của Vercel một cách an toàn
  const MAILSAC_API_KEY = process.env.MAILSAC_API_KEY;

  if (!MAILSAC_API_KEY) {
    console.error('Mailsac API key not found on server.');
    return res.status(500).json({ error: 'Server configuration error: Mailsac API Key is missing.' });
  }

  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }

  try {
    // Gọi Mailsac API để lấy danh sách tin nhắn
    const messagesResponse = await axios.get(`https://mailsac.com/api/addresses/${email}/messages`, {
      headers: { 'Mailsac-Key': MAILSAC_API_KEY }
    });

    // Nếu không có tin nhắn, trả về object rỗng
    if (messagesResponse.data.length === 0) {
      return res.status(200).json({});
    }

    const messageId = messagesResponse.data[0]._id;

    // Lấy nội dung text của tin nhắn mới nhất
    const bodyResponse = await axios.get(`https://mailsac.com/api/text/${email}/${messageId}`, {
      headers: { 'Mailsac-Key': MAILSAC_API_KEY }
    });

    // Trả về nội dung email
    res.status(200).json({ text: bodyResponse.data });

  } catch (error) {
    if (error.response && error.response.status === 404) {
      // Hộp thư chưa tồn tại hoặc trống, đây là trường hợp bình thường
      return res.status(200).json({});
    }
    console.error('Mailsac API proxy error:', error.message);
    res.status(500).json({ error: 'Failed to check email.' });
  }
};
