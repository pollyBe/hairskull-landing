import type { StaticImageData } from "next/image";

import works01 from "@/assets/images/works-01.webp";
import works02 from "@/assets/images/works-02.webp";
import works03 from "@/assets/images/works-03.webp";
import works04 from "@/assets/images/works-04.webp";
import works05 from "@/assets/images/works-05.webp";
import works06 from "@/assets/images/works-06.webp";
import works07 from "@/assets/images/works-07.webp";
import works08 from "@/assets/images/works-08.webp";
import works09 from "@/assets/images/works-09.webp";
import works10 from "@/assets/images/works-10.webp";
import works11 from "@/assets/images/works-11.webp";
import works12 from "@/assets/images/works-12.webp";

export const works = {
  sheetLabel: "ЛИСТ 04 — РАБОТЫ",
  title: "Почерк",
  carouselLabel: "Работы мастера",
  instagramLink: "ещё больше в Instagram",
};

export interface WorkSlide {
  src: StaticImageData;
  alt: string;
}

export const workSlides: WorkSlide[] = [
  { src: works01, alt: "Тёмное каре с чётким срезом" },
  { src: works02, alt: "Мужская стрижка на кудрявых волосах" },
  { src: works03, alt: "Короткая текстурная стрижка" },
  { src: works04, alt: "Блонд-каре" },
  { src: works05, alt: "Короткая стрижка с андеркатом" },
  { src: works06, alt: "Блонд, волны" },
  { src: works07, alt: "Каре с удлинением к лицу" },
  { src: works08, alt: "Длинные слоистые волосы с чёлкой" },
  { src: works09, alt: "Срез каре у подбородка" },
  { src: works10, alt: "Круглое каре с чёлкой" },
  { src: works11, alt: "Пикси в профиль" },
  { src: works12, alt: "Светлое каре в профиль" },
];
