import { http, HttpResponse, delay } from "msw";

const mockUser = {
  id: "user-1",
  name: "谜团探索者",
  email: "explorer@mystic.example",
  avatarUrl: "https://i.pravatar.cc/150?u=user1",
};

const mockToken = "mock-jwt-token-mystic-inquiry-2026";

export const authHandlers = [
  http.post("/api/auth/login", async () => {
    await delay(300);
    return HttpResponse.json({
      data: { user: mockUser, token: mockToken },
      message: "登录成功",
    });
  }),

  http.post("/api/auth/register", async () => {
    await delay(500);
    return HttpResponse.json({
      data: { user: mockUser, token: mockToken },
      message: "注册成功",
    });
  }),
];