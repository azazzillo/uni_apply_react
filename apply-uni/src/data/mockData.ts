// src/data/mockData.ts
// Здесь все данные по ТЗ. Меняй как хочешь.

export interface Faculty {
  id: string;
  name: string;
  description: string;
}

export interface Specialty {
  id: string;
  facultyId: string;
  name: string;
  budgetPlaces: number;
  paidPlaces: number;
  exams: string[]; // названия экзаменов
  profileSubject: string; // профильный предмет
}

export interface Applicant {
  id: string;
  fullName: string;
  specialtyId: string;
  examScores: Record<string, number>; // предмет -> балл
  diplomaAverage: number;
  isEnrolled: boolean;
  transferPossible: boolean;
}

export const faculties: Faculty[] = [
  { id: "1", name: "Факультет Информационных Технологий", description: "Современные IT-специальности" },
  { id: "2", name: "Факультет Экономики и Менеджмента", description: "Бизнес и финансы" },
];

export const specialties: Specialty[] = [
  {
    id: "1",
    facultyId: "1",
    name: "Программная инженерия",
    budgetPlaces: 45,
    paidPlaces: 30,
    exams: ["Математика", "Информатика", "Русский язык"],
    profileSubject: "Информатика",
  },
  // ... добавь сколько угодно
];

export const applicants: Applicant[] = [
  // mock абитуриенты
  {
    id: "a1",
    fullName: "Иван Иванов",
    specialtyId: "1",
    examScores: { "Математика": 95, "Информатика": 98, "Русский язык": 88 },
    diplomaAverage: 4.8,
    isEnrolled: false,
    transferPossible: true,
  },
  // ...
];

// Сроки (меняй здесь)
export const deadlines = {
  documentsEnd: "2026-07-20",
  examsStart: "2026-07-25",
  enrollmentEnd: "2026-08-10",
};