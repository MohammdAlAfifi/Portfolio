interface ProjectVisualProps {
  title: string;
}

/** Decorative schematic, not a screenshot: no private data is shown. */
export default function ProjectVisual({ title }: ProjectVisualProps) {
  const electricity = title.startsWith('Electricity');
  return (
    <figure className="project-visual" aria-hidden="true">
      <svg viewBox="0 0 720 220" role="presentation">
        <rect x="24" y="24" width="672" height="172" rx="6" />
        <line x1="24" y1="62" x2="696" y2="62" />
        <circle cx="48" cy="43" r="5" />
        <circle cx="68" cy="43" r="5" />
        <circle cx="88" cy="43" r="5" />
        {electricity ? (
          <>
            <rect x="64" y="92" width="150" height="72" rx="4" />
            <text x="84" y="122">
              METER
            </text>
            <text x="84" y="148">
              kWh
            </text>
            <path d="M238 128h72M292 112l18 16-18 16" />
            <rect x="334" y="86" width="150" height="84" rx="4" />
            <line x1="334" y1="114" x2="484" y2="114" />
            <line x1="334" y1="142" x2="484" y2="142" />
            <line x1="409" y1="86" x2="409" y2="170" />
            <path d="M508 128h72M562 112l18 16-18 16" />
            <rect x="604" y="92" width="64" height="72" rx="4" />
            <text x="620" y="122">
              XLS
            </text>
            <text className="visual-small" x="612" y="148">
              EXPORT
            </text>
          </>
        ) : (
          <>
            <text x="64" y="104">
              AR
            </text>
            <text x="118" y="104">
              EN
            </text>
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={64 + i * 92} y="128" width="68" height="34" rx="4" />
                <circle cx={98 + i * 92} cy="145" r="7" />
              </g>
            ))}
            <path d="M448 145h58M488 129l18 16-18 16" />
            <rect x="530" y="92" width="126" height="72" rx="4" />
            <text x="552" y="122">
              RESULT
            </text>
            <rect className="visual-fill" x="552" y="138" width="72" height="8" rx="4" />
          </>
        )}
      </svg>
      <figcaption>
        {electricity
          ? 'fig. P-02 — readings to weekly export'
          : 'fig. P-01 — scenarios to personal result'}
      </figcaption>
    </figure>
  );
}
