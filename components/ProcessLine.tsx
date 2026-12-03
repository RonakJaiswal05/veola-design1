import { processStages } from "@/content/data";

/** Six real production stages on a teal line: row on desktop, vertical on mobile. */
export default function ProcessLine({
  layout = "row",
  detailed = false,
}: {
  layout?: "row" | "column";
  detailed?: boolean;
}) {
  return (
    <div className={`process process--${layout}`}>
      <ol className="process__list">
        {processStages.map((s) => (
          <li key={s.n} className="process__step">
            <span className="process__dot" aria-hidden="true" />
            <span className="process__name">
              {s.n}. {s.name}
            </span>
            <span className="process__text">{s.text}</span>
            {detailed ? <span className="process__more">{s.controls}</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
