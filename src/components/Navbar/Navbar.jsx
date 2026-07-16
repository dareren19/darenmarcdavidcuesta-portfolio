import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../ThemeContext";

const links = [
  { title: "About", value: "about" },
  { title: "Resume", value: "resume" },
  { title: "Projects", value: "portfolio" },
  { title: "Contact", value: "contact" },
];

export default function Navbar({ activePage, setActivePage }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="mb-6 overflow-x-auto">
      <div className=" flex w-max items-center gap-2 rounded-2xl border border-(--border) bg-(--surface) p-2 transition-colors duration-300"
      >
        {links.map((link) => (
          <button
            key={link.value}
            onClick={() => setActivePage(link.value)}
            className={`
              rounded-xl
              px-5
              py-2
              font-medium
              transition-all
              duration-300

              ${
                activePage === link.value
                  ? "bg-(--button) text-(--button-text)"
                  : "text-(--text-primary) hover:bg-(--card)"
              }
            `}
          >
            {link.title}
          </button>
        ))}

        <button onClick={toggleTheme}
          className=" ml-2 flex h-10 w-10 items-center justify-center rounded-xl bg-(--button) text-(--button-text) transition-all duration-300 hover:scale-105"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <FaSun size={18} /> : <FaMoon size={18} />}
        </button>
      </div>
    </nav>
  );
}
