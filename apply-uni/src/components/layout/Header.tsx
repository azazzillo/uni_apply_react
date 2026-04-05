// src/components/layout/Header.tsx
// Красивая шапка сайта для всего проекта ApplyUni

import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";
import { LogOut, User, Menu } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const { user, logout, switchRole } = useAuthStore();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Логотип */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 transition group-hover:scale-105">
            <span className="text-white font-bold text-2xl">AU</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tighter text-white">ApplyUni</h1>
            <p className="text-[10px] text-zinc-500 -mt-1 tracking-widest">ПРИЁМНАЯ КОМИССИЯ</p>
          </div>
        </Link>

        {/* Навигация */}
        <nav className="flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-4">
              {/* Информация о пользователе */}
              <div className="hidden md:flex items-center gap-3 bg-zinc-800 px-4 py-2 rounded-2xl border border-zinc-700">
                <User size={20} className="text-emerald-400" />
                <div>
                  <p className="text-sm font-medium">{user.full_name}</p>
                  <p className="text-xs text-zinc-500">
                    {user.role === "secretary" ? "Технический секретарь" : "Абитуриент"}
                  </p>
                </div>
              </div>

              {/* Кнопка переключения роли (для тестирования) */}

              {/* Кнопка выхода */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-5 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-2xl transition-all hover:scale-105"
              >
                <LogOut size={18} />
                <span className="hidden md:inline">Выйти</span>
              </button>
            </div>
          ) : (
            <>
              <Link 
                to="/login" 
                className="px-6 py-2.5 text-zinc-300 hover:text-white transition"
              >
                Войти
              </Link>
              <Link 
                to="/register"
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-2xl transition-all active:scale-95"
              >
                Регистрация
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}