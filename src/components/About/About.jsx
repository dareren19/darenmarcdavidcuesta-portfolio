export default function About() {
  return (
    <section className="rounded-3xl border border-(--border) bg-(--surface) p-6 transition-colors duration-300 md:p-10">
      <h1 className="text-3xl font-bold md:text-4xl">About Me</h1>

      <div className="mt-8 space-y-6 leading-8 text-(--text-secondary)">
        <p>
          I'm a passionate Full Stack Web Developer specializing in Laravel,
          React, Tailwind CSS, REST APIs, and MySQL.
        </p>

        <p>
          I enjoy transforming ideas into fast, responsive, and user-friendly
          web applications while continuously learning modern technologies and
          best development practices.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-semibold">What I Do</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card
          title="Frontend Development"
          desc="Building responsive interfaces with React, Tailwind CSS, and modern JavaScript."
        />

        <Card
          title="Backend Development"
          desc="Developing secure RESTful APIs and business logic using Laravel and MySQL."
        />

        <Card
          title="Responsive Design"
          desc="Creating layouts that look great on desktop, tablet, and mobile devices."
        />

        <Card
          title="Performance"
          desc="Optimizing applications for speed, scalability, and an excellent user experience."
        />
      </div>
    </section>
  );
}

function Card({ title, desc }) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-(--border)
        bg-(--card)
        p-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      <h3 className="mb-3 text-xl font-semibold text-(--text-primary)">
        {title}
      </h3>

      <p className="leading-7 text-(--text-secondary)">{desc}</p>
    </div>
  );
}
