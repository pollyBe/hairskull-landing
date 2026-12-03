import type { StaticImageData } from "next/image";

import type { Principle } from "@/types/content";
import xrayPhoto from "@/assets/images/method-xray-photo.webp";
import xrayIllustration from "@/assets/images/method-xray-scheme.webp";

export const hairSkull = {
  sheetLabel: "ЛИСТ 03 — МЕТОДИКА",
  quote: [
    "Костная структура и волосы — ",
    "равноправные участники",
    " стрижки",
  ],
  quoteNote:
    "Игнорировать одно — значит гадать. Учитывать оба — значит предсказывать результат",
  description:
    "В основе — база Toni&Guy и TIGI. Отличие — работа с костной структурой: текстуру и контрастные зоны строим под конкретного клиента. Вы поймёте, как «усадить» любую стрижку",
  outcomes: {
    title: "Вы узнаете",
    items: [
      "Как создать очень текстурную стрижку без филировки",
      "Как добавить объём даже на тонких волосах",
      "Как убрать лишнюю массу за счёт разных техник в разных зонах головы",
    ],
    note: "Отдаю всю информацию целиком. Сколько унесёте — всё ваше",
    cta: { label: "Хочу на обучение", href: "#edu" },
  },
  toggle: { show: "Показать насквозь", hide: "Скрыть схему" },
};

export const principles: Principle[] = [
  {
    number: "01",
    title: "Анатомия",
    description: "Научитесь видеть форму до начала стрижки",
  },
  {
    number: "02",
    title: "Адаптация",
    description:
      "Надевать стрижку как дорогой костюм — индивидуально на каждого клиента",
  },
  {
    number: "03",
    title: "Простота",
    description:
      "Я за вас объединил все базовые техники и донесу всё просто и без воды",
  },
];

export interface XrayScheme {
  photo: StaticImageData;
  photoAlt: string;
  caption: string;
  scheme: StaticImageData;
  lines: { d: string; dashed?: string }[];
  points: { cx: number; cy: number; r: number }[];
  notes: { text: string; left: string; top: string }[];
}

export const xrayScheme: XrayScheme = {
  photo: xrayPhoto,
  photoAlt: "Геометричная стрижка на манекене",
  caption: "ФИГ. 03 · ПОСМОТРИ НАСКВОЗЬ",
  scheme: xrayIllustration,
  lines: [],
  points: [],
  notes: [{ text: "линия среза", left: "58%", top: "74%" }],
};
