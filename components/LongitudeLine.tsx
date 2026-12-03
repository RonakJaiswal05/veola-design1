import { units } from "@/content/data";

/**
 * The three units placed on one line by their real longitude, west to east.
 * A diagram, not a map: only the order and spacing carry information.
 */
export default function LongitudeLine() {
  const W = 1200;
  const min = 18;
  const max = 116;
  const x = (lon: number) => 40 + ((lon - min) / (max - min)) * (W - 80);
  return (
    <figure className="lon-map">
      <div className="lon-map__list">
        <p className="t-small t-slate">West</p>
        <div className="process process--column">
          <ol className="process__list" aria-label="Units from west to east">
            {units.map((u) => (
              <li key={u.slug} className="process__step">
                <span className="process__dot" aria-hidden="true" />
                <span className="process__name">{u.country}</span>
                <span className="process__text">{u.city}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="t-small t-slate mt-16">East</p>
      </div>
      <svg className="lon-map__svg" viewBox={`0 0 ${W} 150`} role="img" aria-labelledby="lon-title">
        <title id="lon-title">
          Indorama spun yarn units from west to east: Turkey (Çorlu), Uzbekistan (Kokand), Indonesia
          (Purwakarta)
        </title>
        <line x1="0" y1="70" x2={W} y2="70" stroke="#14A8A6" strokeWidth="2" />
        <text x="0" y="132" fontSize="16" fill="#5C6670" fontFamily="var(--font-text)">
          West
        </text>
        <text x={W} y="132" fontSize="16" fill="#5C6670" textAnchor="end" fontFamily="var(--font-text)">
          East
        </text>
        {units.map((u, i) => {
          const cx = x(u.longitude);
          const anchor = i === 0 ? "start" : i === units.length - 1 ? "end" : "middle";
          const tx = i === 0 ? cx - 8 : i === units.length - 1 ? cx + 8 : cx;
          return (
            <g key={u.slug}>
              <circle cx={cx} cy="70" r="9" fill="#FFFFFF" stroke="#14A8A6" strokeWidth="3" />
              <text
                x={tx}
                y="38"
                textAnchor={anchor}
                fontSize="22"
                fill="#1F2A44"
                fontFamily="var(--font-display)"
                fontWeight="500"
              >
                {u.country}
              </text>
              <text x={tx} y="104" textAnchor={anchor} fontSize="17" fill="#5C6670" fontFamily="var(--font-text)">
                {u.cityShort}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
