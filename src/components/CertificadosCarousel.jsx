import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function CertificadosCarousel() {
  const { t } = useTranslation();

  // pega array de certificados [{name, description, link, image}]
  const certificados = t("certificatesCarousel.items", { returnObjects: true }) || [];
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!certificados.length) return null;

  const next = () => setCurrentIndex((prev) => (prev + 1) % certificados.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + certificados.length) % certificados.length);

  const currentCert = certificados[currentIndex];

  return (
    <div className="relative max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6">
      {/* Certificado Atual */}
      <a href={currentCert.link} target="_blank" rel="noopener noreferrer" className="block mb-4">
        <img
          src={currentCert.image}
          alt={`${t("certificatesCarousel.imageAltPrefix")} ${currentCert.name}`}
          className="w-full h-64 object-contain bg-gray-100 rounded-xl"
        />
      </a>

      {/* Nome e Descrição */}
      <h4 className="text-xl font-semibold mb-1">{currentCert.name}</h4>
      <p className="text-gray-600 dark:text-gray-300">{currentCert.description}</p>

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
        {certificados.map((_, i) => (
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
