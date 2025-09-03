// server/index.js
import express from 'express';
const app = express();

app.use(express.json());

// Giả lập cơ sở dữ liệu người dùng
const users = [];

// API Endpoint cho việc Đăng Ký
app.post('/api/register', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email và mật khẩu là bắt buộc.' });
  }
  if (users.find(user => user.email === email)) {
    return res.status(409).json({ message: '⚠️ Danh hiệu đạo đồ đã được khai lập.' });
  }
  users.push({ email, password });
  console.log('Registered Users:', users);
  return res.status(201).json({ message: '✅ Khai tông lập danh thành công.' });
});

// API Endpoint cho việc Đăng Nhập
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    return res.status(200).json({ message: 'Đăng nhập thành công!', user: { email: user.email } });
  } else {
    return res.status(401).json({ message: '⚠️ Danh hiệu hoặc huyền pháp không chính xác.' });
  }
});

// Xuất khẩu app để Nuxt có thể sử dụng
export default app;