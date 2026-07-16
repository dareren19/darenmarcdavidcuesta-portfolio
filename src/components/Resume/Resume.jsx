import Timeline from "./Timeline";
import SkillBar from "./SkillBar";

import { sections } from "../../data/timeline";
import { skills } from "../../data/skills";

export default function Resume() {
  return (
    <section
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
      <h1 className="mb-12 text-4xl font-bold">Resume</h1>

      {sections.map((section) => (
        <Timeline
          key={section.title}
          title={section.title}
          icon={section.icon}
          items={section.items}
        />
      ))}

      <div className="mt-14">
        <h2 className="mb-8 text-3xl font-bold">Technical Skills</h2>

        <div
          className="
            rounded-2xl
            border
            border-(--border)
            bg-(--card)
            p-8
            transition-colors
            duration-300
          "
        >
          <div className="space-y-7">
            {skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
