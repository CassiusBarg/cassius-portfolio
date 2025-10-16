import React, { useState } from "react";
import { Moon, Sun } from "lucide-react";
import VideoCarousel from "./components/VideoCarousel";
import CertificadosCarousel from "./components/CertificadosCarousel";
import SkillsCarousel from "./components/SkillsCarousel";
import {
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaGithub,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaFilePdf,
  FaYoutube
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

// ✅ Imports da tradução
import "./i18n";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./components/LanguageSwitcher";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const { t } = useTranslation();

  const toggleDark = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div>
      {/* Botão de troca de idioma */}
      <LanguageSwitcher />

      {/* Navbar */}
      <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur shadow fixed w-full z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold">{t("hero.name")}</h1>
          <div className="flex items-center space-x-4">
                        <button
              onClick={toggleDark}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
            <a href="#sobre" className="hover:text-blue-600">
              {t("navbar.about")}
            </a>
            <a href="#skills" className="hover:text-blue-600">
              {t("navbar.skills")}
            </a>
            <a href="#projetos" className="hover:text-blue-600">
              {t("navbar.projects")}
            </a>
            <a href="#certificados" className="hover:text-blue-600">
              {t("navbar.certificates")}
            </a>
            <a href="#midias" className="hover:text-blue-600">
              {t("navbar.media")}
            </a>
            <a href="#contato" className="hover:text-blue-600">
              {t("navbar.contact")}
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center text-white">
        <img
          src="/background.png"
          alt="background"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-purple-800/70 -z-10"></div>
        <img
          src="/profile.jpg"
          alt="Cassius"
          className="w-40 h-40 rounded-full border-4 border-white shadow-lg mb-6"
        />
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4">
          {t("hero.name")}
        </h2>
        <p className="text-lg md:text-2xl mb-6">{t("hero.title")}</p>
        <a
          href="#projetos"
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full font-medium shadow-lg hover:scale-105 transition-transform"
        >
          {t("hero.cta")}
        </a>
      </section>

      {/* Sobre Mim */}
      <section id="sobre" className="max-w-4xl mx-auto py-16 px-6">
        <h3 className="text-3xl font-bold mb-6 text-center">
          {t("about.title")}
        </h3>
        <div className="space-y-4 text-justify">
          <p className="indent-6">{t("about.p1")}</p>
          <p className="indent-6">{t("about.p2")}</p>
          <p className="indent-6">{t("about.p3")}</p>
          <p className="indent-6">{t("about.p4")}</p>
          <p className="indent-6">{t("about.p5")}</p>
          <p className="indent-6">{t("about.p6")}</p>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="bg-gradient-to-r from-blue-500 to-purple-600 py-16 px-6 text-white"
      >
        <h3 className="text-3xl font-bold mb-10 text-center">
          {t("skills")}
        </h3>
        <SkillsCarousel />
      </section>

      {/* Vídeo de Apresentação */}
      <section className="py-10 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">{t("presentation.title")}</h3>
        <video controls className="mx-auto rounded-2xl shadow-lg w-1/3">
          <source src="/videos/result.mp4" type="video/mp4" />
          Your browser does not support HTML5 videos.
        </video>
      </section>

      {/* Projetos */}
      <section id="projetos" className="py-16 px-6">
        <h3 className="text-3xl font-bold mb-10 text-center">
          {t("projects.title")}
        </h3>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            { name: "CBDreams", url: "https://cbdreams.org/" },
            { name: "IACREO", url: "https://iacreo.com/" },
            { name: "Matchify", url: "https://matchify.network/" },
            { name: "Delas Bank", url: "https://delasbank.com.br/" },
          ].map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-gray-800 shadow rounded-xl overflow-hidden hover:shadow-lg transition flex flex-col"
            >
              <div className="relative w-full h-48 overflow-hidden">
                <iframe
                  src={project.url}
                  title={project.name}
                  className="absolute top-0 left-0 w-[120%] h-[120%] scale-[0.25] origin-top-left pointer-events-none"
                  style={{
                    transformOrigin: "top left",
                    transform: "scale(0.25)",
                    width: "400%",
                    height: "400%",
                  }}
                ></iframe>
              </div>
              <div className="p-4 text-center font-semibold group-hover:text-blue-600 transition">
                {project.name}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Certificados */}
      <section
        id="certificados"
        className="bg-gray-50 dark:bg-gray-900 py-16 px-6"
      >
        <h3 className="text-3xl font-bold mb-10 text-center">
          {t("certificates.title")}
        </h3>
        <CertificadosCarousel />
      </section>

      {/* Mídias */}
      <section id="midias" className="bg-gray-100 dark:bg-gray-900 py-16 px-6">
        <h3 className="text-3xl font-bold mb-10 text-center">
          {t("media.title")}
        </h3>
        <VideoCarousel />
      </section>

      {/* Contato */}
      <section
        id="contato"
        className="max-w-4xl mx-auto py-16 px-6 text-center"
      >
        <h3 className="text-3xl font-bold mb-6">{t("contact.title")}</h3>
        <div className="space-y-4 text-lg">
          <p className="flex justify-center items-center gap-2">
            <MdEmail className="text-red-500 text-2xl" />
            <a
              className="text-blue-600 hover:underline"
              href="mailto:desenvolvedorcassiusbarg@gmail.com"
            >
              {t("contact.email")}
            </a>
          </p>
          <p className="flex justify-center items-center gap-2">
            <FaWhatsapp className="text-green-500 text-2xl" />
            <a
              className="text-green-600 hover:underline"
              href="https://wa.me/5547997737121"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("contact.whatsapp")}
            </a>
          </p>
          <p className="flex justify-center items-center gap-2">
            <FaMapMarkerAlt className="text-red-600 text-2xl" />
            <a
              className="text-red-600 hover:underline"
              href="https://www.google.com/maps?q=Rua+Tirana+156,+Ubatuba,+São+Francisco+do+Sul,+SC"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("contact.address")}
            </a>
          </p>
          <p className="flex justify-center items-center gap-2">
            <FaFilePdf className="text-purple-600 text-2xl" />
            <a
              className="text-purple-600 hover:underline"
              href="/CassiusViniciusBarg_EngenheiroDeSoftware.pdf"
              download
            >
              {t("contact.cv")}
            </a>
          </p>

          {/* Redes Sociais */}
          <h4 className="text-2xl font-semibold mt-10 mb-4">
            {t("contact.social")}
          </h4>
          <div className="flex justify-center gap-6 text-2xl">
            <a
              href="https://www.linkedin.com/in/cassiusbarg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:scale-110 transition-transform"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.facebook.com/cassius.vinicius.31"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:scale-110 transition-transform"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.instagram.com/cassiusbarg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:scale-110 transition-transform"
            >
              <FaInstagram />
            </a>
            <a
              href="https://github.com/cassiusbarg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-800 hover:scale-110 transition-transform"
            >
              <FaGithub />
            </a>
            <a
              href="https://youtube.com/@cassiusbarg"
              target="_blank"
              rel="noopener noreferrer"
               className="text-red-600 hover:scale-110 transition-transform"
           >
               <FaYoutube />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
