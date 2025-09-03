// server/api/auth.post.js

// Giả lập cơ sở dữ liệu người dùng (sẽ được thay thế bằng DB thật sau)
const users = [];

export default defineEventHandler(async (event) => {
  // Đọc dữ liệu được gửi từ frontend
  const body = await readBody(event);
  const { action, email, password } = body;

  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email và mật khẩu là bắt buộc.',
    });
  }

  // Xử lý logic Đăng Ký
  if (action === 'register') {
    if (users.find(user => user.email === email)) {
      throw createError({
        statusCode: 409, // 409 Conflict
        statusMessage: '⚠️ Danh hiệu đạo đồ đã được khai lập.',
      });
    }
    users.push({ email, password });
    console.log('Registered Users:', users);
    return { message: '✅ Khai tông lập danh thành công.' };
  }

  // Xử lý logic Đăng Nhập
  if (action === 'login') {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      return { message: 'Đăng nhập thành công!', user: { email: user.email } };
    } else {
      throw createError({
        statusCode: 401, // 401 Unauthorized
        statusMessage: '⚠️ Danh hiệu hoặc huyền pháp không chính xác.',
      });
    }
  }

  // Trường hợp action không hợp lệ
  throw createError({
    statusCode: 400,
    statusMessage: 'Hành động không hợp lệ.',
  });
});