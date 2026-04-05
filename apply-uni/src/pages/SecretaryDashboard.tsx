// src/pages/SecretaryDashboard.tsx
// Панель управления для секретаря — все функции по ТЗ

export default function SecretaryDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-10">Панель технического секретаря</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mb-4">Управление абитуриентами</h3>
          <p className="text-zinc-400">Регистрация, просмотр документов, ввод результатов экзаменов</p>
          <button className="mt-6 w-full py-4 bg-emerald-500 hover:bg-emerald-600 rounded-2xl font-medium">
            Зарегистрировать абитуриента
          </button>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mb-4">Конкурс и зачисление</h3>
          <p className="text-zinc-400">Просмотр проходных баллов, ручное зачисление, перераспределение мест</p>
          <button className="mt-6 w-full py-4 bg-emerald-500 hover:bg-emerald-600 rounded-2xl font-medium">
            Открыть список конкурса
          </button>
        </div>
      </div>

      {/* TODO: Добавить таблицы с данными, модальные окна для редактирования сроков и т.д. */}
    </div>
  );
}