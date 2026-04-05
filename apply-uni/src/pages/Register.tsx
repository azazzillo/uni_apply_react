// src/pages/Register.tsx
// Страница регистрации (для абитуриента)

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const res = await fetch("http://localhost:8088/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            full_name: form.fullName,
            email: form.email,
            password: form.password,
        }),
        });

        if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Ошибка регистрации");
        }

        alert("Регистрация прошла успешно! Теперь войдите в систему.");
        navigate("/login");
    } catch (e: any) {
        alert(e.message);
    }
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
        <h2 className="text-3xl font-bold text-center mb-8">Регистрация абитуриента</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-zinc-400 mb-2">ФИО полностью</label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-3 focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-2">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-3 focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-2">Пароль</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-3 focus:border-emerald-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 font-semibold rounded-2xl text-lg transition"
          >
            Зарегистрироваться
          </button>
        </form>

        <p className="text-center mt-8 text-zinc-500">
          Уже есть аккаунт?{" "}
          <Link to="/login" className="text-emerald-400 hover:underline">
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
}