// src/pages/ApplicantDashboard.tsx
// Главная страница для абитуриента — всё по ТЗ

import { useState } from "react";
import { Calendar, Award, ArrowRight } from "lucide-react";
// import mockData если нужно

export default function ApplicantDashboard() {
  const [activeTab, setActiveTab] = useState<"schedule" | "results" | "competition">("schedule");

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-2">Личный кабинет абитуриента</h1>
      <p className="text-zinc-400 mb-10">Добро пожаловать! Следи за своим поступлением</p>

      {/* Табы */}
      <div className="flex border-b border-zinc-800 mb-8">
        {["schedule", "results", "competition"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-8 py-4 font-medium transition ${activeTab === tab
                ? "border-b-2 border-emerald-500 text-emerald-400"
                : "text-zinc-400 hover:text-zinc-200"
              }`}
          >
            {tab === "schedule" && "Расписание экзаменов"}
            {tab === "results" && "Мои результаты"}
            {tab === "competition" && "Конкурс и зачисление"}
          </button>
        ))}
      </div>

      {/* Здесь будет разный контент в зависимости от таба */}
      {activeTab === "schedule" && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
          <h3 className="text-2xl mb-6">Расписание экзаменов</h3>
          <p className="text-emerald-400">Математика — 25 июля 2026, 09:00</p>
          {/* TODO: Подключи реальные данные из API */}
        </div>
      )}

      {activeTab === "results" && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
          <h3 className="text-2xl mb-6">Результаты экзаменов</h3>
          <p>Пока результатов нет или они будут отображаться здесь</p>
          {/* TODO: Таблица с баллами */}
        </div>
      )}

      {activeTab === "competition" && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
          <h3 className="text-2xl mb-6">Статус конкурса</h3>
          <p className="text-emerald-400 font-medium">Вы проходите по конкурсу на бюджет!</p>
          <button className="mt-6 px-6 py-3 bg-emerald-500 rounded-2xl flex items-center gap-2">
            Перевестись на другую специальность <ArrowRight />
          </button>
        </div>
      )}
    </div>
  );
}