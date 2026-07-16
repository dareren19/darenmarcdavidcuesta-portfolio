import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="
        rounded-3xl
        border
        border-(--border)
        bg-(--surface)
        p-6
        transition-colors
        duration-300
        md:p-10
      "
    >
      <h1 className="mb-8 text-4xl font-bold">Contact</h1>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <ContactCard
            icon={<FaEnvelope />}
            title="Email"
            value="darenmarcdavidcuesta@yahoo.com"
          />

          <ContactCard icon={<FaPhone />} title="Phone" value="09216854958" />

          <ContactCard
            icon={<FaGithub />}
            title="GitHub"
            value="github.com/yourusername"
          />

          <ContactCard
            icon={<FaLinkedin />}
            title="LinkedIn"
            value="linkedin.com/in/yourusername"
          />
        </div>

        <form className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="
              w-full
              rounded-xl
              border
              border-(--border)
              bg-(--card)
              p-4
              text-(--text-primary)
              placeholder:text-(--text-secondary)
              outline-none
              transition
              focus:border-(--accent)
            "
          />

          <input
            type="email"
            placeholder="Email Address"
            className="
              w-full
              rounded-xl
              border
              border-(--border)
              bg-(--card)
              p-4
              text-(--text-primary)
              placeholder:text-(--text-secondary)
              outline-none
              transition
              focus:border-(--accent)
            "
          />

          <textarea
            rows={6}
            placeholder="Your message..."
            className="
              w-full
              rounded-xl
              border
              border-(--border)
              bg-(--card)
              p-4
              text-(--text-primary)
              placeholder:text-(--text-secondary)
              outline-none
              transition
              focus:border-(--accent)
            "
          />

          <button
            type="submit"
            className="
              rounded-xl
              bg-(--button)
              px-8
              py-3
              font-semibold
              text-(--button-text)
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-lg
            "
          >
            Send Message
          </button>
        </form>
      </div>
    </motion.section>
  );
}

function ContactCard({ icon, title, value }) {
  return (
    <div
      className="
        flex
        items-center
        gap-5
        rounded-2xl
        border
        border-(--border)
        bg-(--card)
        p-5
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-md
      "
    >
      <div className="text-xl text-(--text-primary)">{icon}</div>

      <div>
        <p className="text-sm text-(--text-secondary)">{title}</p>

        <p className="text-(--text-primary)">{value}</p>
      </div>
    </div>
  );
}
