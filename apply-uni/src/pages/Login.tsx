// src/pages/Login.tsx
// Страница авторизации

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogIn } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, user } = useAuthStore();   // ← добавь user здесь
  const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
        const response = await fetch("http://localhost:8088/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,
        }),
        });

        if (!response.ok) {
        throw new Error("Неверный email или пароль");
        }

        const data = await response.json();

        // сохраняем пользователя в store
        login(data);

        // редирект по роли
        navigate(data.role === "secretary" ? "/secretary" : "/dashboard");

    } catch (error) {
        alert("Ошибка входа: " + (error as Error).message);
    } finally {
        setLoading(false);
    }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
        <div className="text-center mb-10">
          <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-4">
            <LogIn className="w-9 h-9 text-emerald-400" />
          </div>
          <h2 className="text-3xl font-bold">Вход в систему</h2>
          <p className="text-zinc-400 mt-2">Приёмная комиссия ApplyUni</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Email или логин</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-3 focus:outline-none focus:border-emerald-500 transition"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-2">Пароль</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-3 focus:outline-none focus:border-emerald-500 transition"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-600/50 font-semibold rounded-2xl text-lg transition-all active:scale-[0.98]"
          >
            {loading ? "Вход..." : "Войти"}
          </button>
        </form>

        <p className="text-center mt-8 text-zinc-500">
          Нет аккаунта?{" "}
          <Link to="/register" className="text-emerald-400 hover:underline">
            Зарегистрироваться
          </Link>
        </p>

        {/* Для удобства тестирования */}
        <div className="mt-6 text-center text-xs text-zinc-500">
          Для теста секретаря используй email: secretary@uni.kz
        </div>
      </div>
    </div>
  );
}