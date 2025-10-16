import React, { useState } from "react";
import { useTranslation } from "react-i18next";

export default function SkillsCarousel() {
  const { t } = useTranslation();
  // pega array de objetos [{title, skills: []}, ...] dos JSONs
  const categories = t("skillsCarousel.categories", { returnObjects: true }) || [];

  const [index, setIndex] = useState(0);
  const prevCategory = () => setIndex((prev) => (prev === 0 ? categories.length - 1 : prev - 1));
  const nextCategory = () => setIndex((prev) => (prev === categories.length - 1 ? 0 : prev + 1));

  if (!categories.length) return null;

  return (
    <div className="text-center">
      <h3 className="text-3xl font-bold mb-6">{categories[index].title}</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {categories[index].skills.map((skill, i) => (
          <div key={i} className="p-4 bg-white/20 rounded-lg shadow">
            {skill}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-6 mt-6">
        <button
          onClick={prevCategory}
          className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition"
        >
          ◀ {t("common.previous")}
        </button>
        <button
          onClick={nextCategory}
          className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition"
        >
          {t("common.next")} ▶
        </button>
      </div>
    </div>
  );
}
