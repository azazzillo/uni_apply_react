// src/services/api.ts
// ВСЁ, что связано с бэкендом — здесь. Просто замени fetch на свой URL.

const API_BASE = "http://localhost:5000/api"; // ← твой бэкенд

export const api = {
  // Пример
  login: async (email: string, password: string) => {
    // TODO: заменить на реальный запрос
    // return fetch(`${API_BASE}/auth/login`, { method: "POST", body: JSON.stringify({email, password}) });
    console.log("🔥 Логин отправлен на бэкенд");
    return { success: true }; // mock
  },

  getFaculties: async () => {
    // TODO: fetch(`${API_BASE}/faculties`)
    return []; // mock из mockData
  },

  // Добавляй сюда все методы: createApplicant, setExamResult, enroll и т.д.
  // Комментарии везде — меняй без страха!
};