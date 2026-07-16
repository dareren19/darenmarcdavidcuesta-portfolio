import { motion } from "framer-motion";

export default function SkillBar({ name, percentage }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-medium text-(--text-primary)">{name}</span>

        <span className="text-sm text-(--text-secondary)">
          {percentage}%
        </span>
      </div>

      <div
        className="
          h-2.5
          overflow-hidden
          rounded-full
          bg-(--border)
        "
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="
            h-full
            rounded-full
            bg-(--button)
          "
        />
      </div>
    </div>
  );
}
