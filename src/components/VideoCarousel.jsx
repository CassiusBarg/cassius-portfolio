import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const videos = [
  { id: "iacreo_translation", type: "youtube", url: "https://www.youtube.com/embed/wFd0S69o9wE" },
  { id: "auto_publish_app", type: "youtube", url: "https://youtube.com/embed/qwWjqLM07Qs" },
  { id: "full_stack_quest_ad", type: "youtube", url: "https://www.youtube.com/embed/H43dC1a2yuA" },
  { id: "pousada_happy", type: "youtube", url: "https://www.youtube.com/embed/OegkmBXDU3k" }
];

export default function VideoCarousel() {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % videos.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);

  const currentVideo = videos[currentIndex];
  const title = t(`videos.items.${currentVideo.id}.title`);
  const description = t(`videos.items.${currentVideo.id}.description`);

  return (
    <div className="relative max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6">
      {/* Conteúdo do Vídeo */}
      <div className="mb-4">
        {currentVideo.type === "youtube" ? (
          <iframe
            className="w-full h-64 md:h-80 rounded-xl"
            src={currentVideo.url}
            title={title}
            frameBorder="0"
            allowFullScreen
          ></iframe>
        ) : (
          <a
            href={currentVideo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-6 bg-gray-100 dark:bg-gray-700 rounded-xl text-center hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          >
            <p className="text-lg font-semibold mb-2">{title}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {t("videos.openInBrowser")}
            </p>
          </a>
        )}
      </div>

      {/* Título e Descrição */}
      <h4 className="text-xl font-semibold mb-1">{title}</h4>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>

      {/* Controles */}
      <div className="flex justify-between mt-6">
        <button
          onClick={prev}
          className="p-2 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          aria-label={t("common.previous")}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          className="p-2 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          aria-label={t("common.next")}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Indicadores */}
      <div className="flex justify-center mt-4 space-x-2">
        {videos.map((_, i) => (
          <span
            key={i}
            className={`w-3 h-3 rounded-full transition ${
              i === currentIndex ? "bg-blue-600" : "bg-gray-400 dark:bg-gray-600"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
}
