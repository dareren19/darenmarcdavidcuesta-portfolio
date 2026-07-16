import { useState } from "react";

import {
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaChevronDown,
  FaFileDownload,
} from "react-icons/fa";

import profileLight from "../../assets/images/profile-light.jpg";
import profileDark from "../../assets/images/profile-dark.png";
import { useTheme } from "../ThemeContext";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineDocumentArrowDown } from "react-icons/hi2";

export default function Sidebar() {
  const [showInfo, setShowInfo] = useState(false);
  const { theme } = useTheme();

  const contactItems = [
    {
      id: 1,
      icon: FaEnvelope,
      label: "Email",
      value: "darenmarcdavidcuesta@yahoo.com",
      valueClass: "text-xs truncate",
    },
    {
      id: 2,
      icon: FaPhone,
      label: "Contact",
      value: "09216854958",
      valueClass: "text-sm",
    },
    {
      id: 3,
      icon: FaCalendarAlt,
      label: "Birthday",
      value: "August 19, 1998",
      valueClass: "text-sm",
    },
    {
      id: 4,
      icon: FaMapMarkerAlt,
      label: "Location",
      value: "G.M.A Cavite",
      valueClass: "text-sm",
    },
  ];

  return (
    <motion.aside
      layout
      transition={{
        layout: {
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      className="
        w-full
        rounded-3xl
        border
        border-(--border)
        bg-(--surface)
        p-6

        lg:sticky
        lg:top-6
        lg:h-fit
    "
    >
      {/* Mobile Header */}
      <div className="lg:hidden">
        <div className="flex items-start justify-between gap-4 lg:hidden">
          <div className="flex gap-4">
            <motion.img
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              src={theme === "dark" ? profileLight : profileDark}
              className="h-32 w-32 rounded-3xl object-cover"
              src={theme === "dark" ? profileLight : profileDark}
              className="
      h-20
      w-20
      rounded-2xl
      object-cover
      
      
      hover:scale-105
"
            />

            <div>
              <h1 className="text-2xl font-bold leading-tight">
                Daren Marc David Cuesta
              </h1>

              <p className="mt-2 inline-block rounded-xl bg-(--card) px-3 py-1 text-xs text-(--text-secondary)">
                Full Stack Web Developer
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowInfo(!showInfo)}
            className="
    shrink-0
    flex
    items-center
    gap-2
    rounded-xl
    border
    border-(--border)
    bg-(--card)
    px-3
    py-2
    text-xs
    transition-all
    duration-300
    hover:scale-105
    hover:bg-(--button)
    hover:text-(--button-text)
"
          >
            {showInfo ? "Hide" : "Details"}

            <FaChevronDown
              className={`transition-transform duration-300 ${
                showInfo ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>
      {/* Desktop Header */}
      <div className="hidden lg:block">
        <div className="hidden lg:flex flex-col items-center text-center">
          <motion.img
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            src={theme === "dark" ? profileLight : profileDark}
            className="h-32 w-32 rounded-3xl object-cover hover:scale-105"
          />

          <h1 className="mt-6 text-3xl font-bold">Daren Marc David Cuesta</h1>

          <p className="mt-3 rounded-xl bg-(--card) px-4 py-2 text-sm">
            Full Stack Web Developer
          </p>
        </div>
      </div>
      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.35,
            }}
            className="overflow-hidden lg:hidden"
          ></motion.div>
        )}
      </AnimatePresence>

      {/* Contact Information - Toggle Section */}
      <div
        className={`relative overflow-hidden transition-all duration-500
          ${showInfo ? "mt-6 max-h-150 opacity-100" : "max-h-0 opacity-0"}
          lg:mt-2 lg:max-h-none lg:opacity-100
        `}
      >
        <div className="my-4 h-px bg-(--border) opacity-70" />
        <div className="space-y-6">
          {/* Contact Items - 2 columns on mobile, 1 column on desktop */}
          <div className="grid grid-cols-1 gap-4 min-[645px]:grid-cols-2 lg:grid-cols-1">
            {contactItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  x: -15,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                className="flex items-center gap-4 rounded-xl bg-(--card) p-4 transition-all duration-200 hover:bg-(--button) hover:text-(--button-text) group"
              >
                <item.icon className="text-(--text-primary) text-lg shrink-0 group-hover:text-(--button-text) transition-colors" />
                <div className="min-w-0">
                  <p className="text-xs uppercase text-(--text-secondary) group-hover:text-(--button-text) transition-colors">
                    {item.label}
                  </p>
                  <p
                    className={`${item.valueClass} text-(--text-primary) group-hover:text-(--button-text) transition-colors`}
                  >
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="my-4 h-px bg-(--border) opacity-70" />
          {/* Social Icons */}
          <div className="flex ml-2 gap-2 text-xl">
            <a
              href="https://github.com/dareren19"
              target="_blank"
              rel="noopener noreferrer"
              className="
      flex
      h-11
      w-11
      items-center
      justify-center
      rounded-full
      bg-(--card)
      transition-all
      duration-300
      hover:-translate-y-1
      hover:scale-110
      hover:bg-(--button)
      hover:text-(--button-text)
    "
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/YOUR-LINK"
              target="_blank"
              rel="noopener noreferrer"
              className="
      flex
      h-11
      w-11
      items-center
      justify-center
      rounded-full
      bg-(--card)
      transition-all
      duration-300
      hover:-translate-y-1
      hover:scale-110
      hover:bg-(--button)
      hover:text-(--button-text)
    "
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="/Daren_Marc_David_Cuesta_CV.pdf"
              download
              className="
      flex h-11 items-center gap-2
      rounded-full
      bg-(--card)
      px-4
      text-sm font-medium
      transition-all duration-300
      hover:-translate-y-1 hover:scale-105
      hover:bg-(--button) hover:text-(--button-text)
    "
            >
              <HiOutlineDocumentArrowDown className="text-[20px]" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
