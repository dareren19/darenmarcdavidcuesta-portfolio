export default function Timeline({ title, icon: Icon, items }) {
  return (
    <section className="mb-14">
      <div className="mb-8 flex items-center gap-4">
        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-(--button)
            text-(--button-text)
            shadow-sm
            transition-colors
            duration-300
          "
        >
          <Icon size={20} />
        </div>

        <h2 className="text-3xl font-bold text-(--text-primary)">
          {title}
        </h2>
      </div>

      <div className="relative border-l-2 border-(--border) pl-8">
        {items.map((item, index) => (
          <div key={index} className="relative mb-10 last:mb-0">
            <div
              className="
                absolute
                -left-9.5
                top-2
                h-4
                w-4
                rounded-full
                border-4
                border-(--surface)
                bg-(--button)
              "
            />

            <h3 className="text-xl font-semibold text-(--text-primary)">
              {item.title}
            </h3>

            <p className="mt-1 text-(--text-primary)">
              {item.place}
            </p>

            <p className="mb-3 text-sm text-(--text-secondary)">
              {item.year}
            </p>

            <p className="leading-8 text-(--text-secondary)">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}