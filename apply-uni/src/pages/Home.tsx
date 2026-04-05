// src/pages/Home.tsx
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export default function Home() {
  const { user } = useAuthStore();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="text-center mb-20">
        <h1 className="text-7xl font-bold tracking-tighter bg-gradient-to-r from-emerald-400 to-white bg-clip-text text-transparent">
          ApplyUni
        </h1>
        <p className="mt-4 text-2xl text-zinc-400">
          Приёмная комиссия университета — всё в одном месте
        </p>
        <div className="mt-10 flex gap-4 justify-center">
          {!user ? (
            <>
              <Link to="/login" className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-semibold text-lg transition">
                Войти
              </Link>
              <Link to="/register" className="px-8 py-4 border border-zinc-700 hover:border-zinc-400 text-white rounded-2xl font-semibold text-lg transition">
                Регистрация
              </Link>
            </>
          ) : (
            <Link to={user.role === "applicant" ? "/dashboard" : "/secretary"} className="...">
              Перейти в личный кабинет
            </Link>
          )}
        </div>
      </div>

      {/* Карточки факультетов и дедлайны */}
      {/* ... красивые карточки с Tailwind ... */}
    </div>
  );
}