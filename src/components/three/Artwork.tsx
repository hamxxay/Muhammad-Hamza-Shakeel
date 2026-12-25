import { useId } from "react";
function Gallery({ alternate }: { alternate: boolean }) {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          className={i === (alternate ? 1 : 0) ? "chosen" : ""}
          transform={
            "translate(" +
            (38 + i * 226) +
            " " +
            (i === 1 ? 35 : 73) +
            ") rotate(" +
            (i - 1) * 7 +
            " 105 130)"
          }
        >
          <g className="float">
            <rect
              width="208"
              height="254"
              rx="3"
              fill="#161517"
              stroke="#bf9972"
              strokeWidth="7"
            />
            <rect x="12" y="12" width="184" height="230" fill="#ede6cf" />
            <svg x="22" y="22" width="164" height="210" viewBox="0 0 164 210">
              <rect
                width="164"
                height="210"
                fill={["#bf573c", "#232829", "#d9ae71"][i]}
              />
              <circle
                cx={alternate ? 110 : 61}
                cy="78"
                r={42 + i * 6}
                fill={["#f1cc85", "#c4c782", "#964736"][i]}
              />
              {Array.from({ length: 21 }, (_, k) => (
                <path
                  key={k}
                  d={`M-5 ${80 + k * 7} Q${i * 60} ${220 + k * 4} 172 ${55 + i * 31 + k * 6}`}
                  stroke={k % 3 ? "#152b29" : "#fcf0d3"}
                  strokeWidth={k % 3 ? 8 : 2}
                  fill="none"
                />
              ))}
            </svg>
          </g>
        </g>
      ))}
      <text x="370" y="370" textAnchor="middle" letterSpacing="4">
        LOT 0{alternate ? 2 : 1}　 ·　 LIVE BIDDING
      </text>
    </>
  );
}
function Kitchen({ alternate }: { alternate: boolean }) {
  return (
    <>
      <g transform="rotate(-11 350 190)">
        <rect x="242" y="48" width="229" height="315" rx="22" fill="#637b46" />
      </g>
      <g className="recipe" transform="rotate(6 370 200)">
        <rect x="260" y="22" width="229" height="346" rx="30" fill="#faf6e9" />
        <text x="285" y="65" fill="#274633" fontWeight="bold">
          Smart Kitchen
        </text>
        <circle cx="374" cy="171" r="83" fill="#dcdac9" />
        <circle cx="374" cy="167" r="74" fill="#fff" />
        {Array.from({ length: 30 }, (_, i) => (
          <ellipse
            key={i}
            cx="374"
            cy={132 - (i % 4) * 6}
            rx={8 + (i % 7)}
            ry="18"
            transform={"rotate(" + i * 137 + " 374 167)"}
            fill={["#799b36", "#dd6332", "#254e27", "#f1bd48"][i % 4]}
          />
        ))}
        <text x="285" y="287" fill="#254e27">
          {alternate ? "Allergy filters" : "Recipe match"}
        </text>
        <rect x="286" y="308" width="166" height="19" rx="9" fill="#b9d469" />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g
          key={i}
          transform={`translate(${[144, 170, 573, 601][i]} ${[114, 279, 100, 255][i]}) rotate(${i * 45})`}
        >
          <g className="float">
            {i % 2 ? (
              <>
                <path d="M0 60Q-84 -10 0 -62 Q80 0 0 60" fill="#84a944" />
                <path
                  d="M0 60V-42M0 17L20 -9M0 0L-20 -26"
                  stroke="#35592f"
                  strokeWidth="4"
                />
              </>
            ) : (
              <>
                <circle r="42" fill="#db4726" />
                <ellipse cx="-16" cy="-15" rx="10" ry="16" fill="#ff9070" />
                <path
                  d="M-22 -30L0 -42L18 -22L11 -44L24 -51L-11 -47Z"
                  fill="#748e33"
                />
              </>
            )}
          </g>
        </g>
      ))}
    </>
  );
}
function Workflow({ alternate }: { alternate: boolean }) {
  return (
    <>
      {["Hot", "Warm", "Cold"].map((s, i) => (
        <g className="branch" key={s}>
          <path
            className="flow"
            d={`M140 196H328 C480 196 436 ${72 + i * 124} 564 ${72 + i * 124}`}
            stroke="#ceff00"
            strokeWidth="3"
            fill="none"
          />
          <rect
            x="552"
            y={34 + i * 124}
            width="149"
            height="76"
            rx="18"
            stroke="#666"
            fill="#1a201f"
          />
          <circle
            cx="581"
            cy={72 + i * 124}
            r="7"
            fill={["#ff9068", "#fad579", "#abc2b2"][i]}
          />
          <text x="605" y={80 + i * 124}>
            {s}
          </text>
        </g>
      ))}
      <g className="float">
        <path d="M55 149H170V226H110L75 251V226H55Z" fill="#d0ff00" />
        <text x="80" y="200" fill="#15191a" fontSize="38">
          •••
        </text>
      </g>
      <rect
        x="265"
        y="143"
        width="140"
        height="106"
        rx="26"
        fill="#303733"
        stroke="#a4a987"
      />
      <text x="335" y="205" textAnchor="middle">
        {alternate ? "Classify" : "n8n"}
      </text>
    </>
  );
}
function Solar({ alternate }: { alternate: boolean }) {
  return (
    <>
      <g className="sun">
        <circle cx="159" cy="95" r="75" fill="#ffd64e" opacity=".09" />
        <circle cx="159" cy="95" r="49" fill="#ffd64e" />
      </g>
      <path d="M170 239V314M124 315H224" stroke="#85898e" strokeWidth="13" />
      <g className="panel" transform="translate(93 137) skewX(-22)">
        <rect width="249" height="125" fill="#636f73" />
        {Array.from({ length: 32 }, (_, i) => (
          <rect
            key={i}
            x={4 + (i % 8) * 30.5}
            y={4 + Math.floor(i / 8) * 30}
            width="27"
            height="27"
            rx="3"
            fill="#202a33"
          />
        ))}
      </g>
      <path d="M392 66V286H704" fill="none" stroke="#707575" />
      <path
        d="M394 249Q493 241 527 167T698 229"
        stroke="#999"
        strokeDasharray="7 6"
        fill="none"
        strokeWidth="3"
      />
      <path
        className="curve"
        d="M394 263Q467 224 525 114T698 250"
        stroke="#d0ff00"
        strokeWidth="4"
        fill="none"
      />
      {[
        [394, 263],
        [525, 114],
        [698, 250],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={alternate ? 10 : 5} fill="#d0ff00" />
      ))}
      <text x="401" y="336" fill="#bbb">
        Baseline
      </text>
      <text x="562" y="336" fill="#d0ff00">
        Forecast
      </text>
    </>
  );
}
function Studio({ alternate }: { alternate: boolean }) {
  return (
    <>
      <g className="float">
        <rect x="40" y="96" width="176" height="208" rx="14" fill="#1a201f" stroke="#666" />
        <text x="62" y="134" fill="#d0ff00">
          CSV
        </text>
        {Array.from({ length: 15 }, (_, i) => (
          <rect
            key={i}
            x={62 + (i % 3) * 46}
            y={156 + Math.floor(i / 3) * 26}
            width="36"
            height="12"
            rx="3"
            fill={i % 3 === 2 ? "#d0ff00" : "#59605d"}
          />
        ))}
      </g>
      <path className="flow" d="M226 200H300" stroke="#d0ff00" strokeWidth="3" />
      <rect x="310" y="40" width="392" height="320" rx="18" fill="#1a201f" stroke="#666" />
      <path d="M310 84H702" stroke="#666" />
      {[334, 354, 374].map((x) => (
        <circle key={x} cx={x} cy="62" r="5" fill="#737a77" />
      ))}
      <text x="400" y="70" fontSize="19" fill="#bbb">
        {alternate ? "Clusters" : "Model comparison"}
      </text>
      {alternate
        ? Array.from({ length: 42 }, (_, i) => {
            const group = i % 3;
            const step = Math.floor(i / 3);
            const angle = step * 2.4;
            const reach = 13 * Math.sqrt(step);
            return (
              <circle
                key={i}
                cx={[408, 520, 618][group] + Math.cos(angle) * reach * 1.2}
                cy={[282, 168, 268][group] + Math.sin(angle) * reach}
                r="6"
                fill={["#d0ff00", "#ff9068", "#abc2b2"][group]}
              />
            );
          })
        : [640, 604, 588, 540, 498].map((x, i) => (
            <g key={x}>
              <path d={`M344 ${126 + i * 48}H670`} stroke="#3c4341" />
              <path
                d={`M${x - 92} ${126 + i * 48}H${x}`}
                stroke={i ? "#abc2b2" : "#d0ff00"}
                strokeWidth="4"
              />
              <circle
                cx={x - 92}
                cy={126 + i * 48}
                r="8"
                fill="#1a201f"
                stroke={i ? "#abc2b2" : "#d0ff00"}
                strokeWidth="3"
              />
              <circle cx={x} cy={126 + i * 48} r="9" fill={i ? "#abc2b2" : "#d0ff00"} />
            </g>
          ))}
    </>
  );
}
export default function Artwork({
  slug,
  alternate,
}: {
  slug: string;
  alternate: boolean;
}) {
  const id = useId();
  const Illustration =
    slug === "openstudio-ai"
      ? Studio
      : slug === "art-auction"
        ? Gallery
        : slug === "smart-kitchen"
          ? Kitchen
          : slug === "whatsapp-lead-qualification"
            ? Workflow
            : Solar;
  return (
    <svg
      viewBox="0 0 740 400"
      fill="white"
      fontSize="23"
      role="img"
      data-art={slug}
      data-alt={alternate}
      aria-labelledby={id}
    >
      <title id={id}>{slug.replaceAll("-", " ")} illustration</title>
      <Illustration alternate={alternate} />
    </svg>
  );
}
