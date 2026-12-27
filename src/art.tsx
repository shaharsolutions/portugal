import { useId } from "react";
import { Plane } from "lucide-react";
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 152 60" fill="none" aria-hidden="true">
      <text
        x="0"
        y="44"
        fill="currentColor"
        fontFamily="Georgia,serif"
        fontStyle="italic"
        fontSize="42"
        letterSpacing="-3"
      >
        S<tspan fontSize="29"> &amp; </tspan>E
      </text>
      <path
        d="M71 39 Q89 48 104 29 C106 16 91 23 101 31 Q113 38 131 15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />
      <path
        d="M121 12l7 -1 4 -5 -10 -5 2 -1 14 2q7 -5 9 -2t-6 7l-3 15 -2 1 -2 -12 -6 3 -2 6 -2 -5Z"
        transform="translate(-5 7)"
        fill="var(--plane,#f5bd41)"
      />
    </svg>
  );
}
export function Ola() {
  return (
    <svg viewBox="0 0 248 104" className="ola" fill="none" aria-hidden="true">
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="rotate(-8 130 53)"
      >
        <path
          strokeWidth="6.4"
          d="M99 26C85 5 51 26 45 61C39 100 77 86 94 55C112 23 93 8 78 26C60 50 86 69 114 45C146 17 132 3 124 18C114 35 93 89 116 79Q125 74 136 57M164 53C160 38 140 48 134 68C127 92 153 75 164 48C152 79 162 84 179 66M185 81L176 96M155 32L173 19"
        />
        <path
          strokeWidth="3"
          d="M59 42Q42 80 61 86M119 27Q97 72 108 78M27 49l-14 -7M34 37L22 24M41 30l-3 -12M193 44l16 -15M199 53l23 -7M199 63l14 1"
        />
      </g>
    </svg>
  );
}
export function Underline() {
  return (
    <svg
      className="underline-art"
      viewBox="0 0 260 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 16Q90 -2 257 9 Q150 6 54 16Q111 6 220 7"
        stroke="currentColor"
        strokeWidth="3.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function Stamp({ small = false }: { small?: boolean }) {
  const id = small ? "foot" : "hero";
  return (
    <svg
      className="stamp"
      viewBox="0 0 180 132"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <defs>
        <path id={id + "up"} d="M21 68a44 44 0 1 1 88 0" />
        <path id={id + "dn"} d="M12 64a53 53 0 0 0 106 0" />
      </defs>
      <circle cx="65" cy="66" r="61" strokeWidth="2" />
      <circle cx="65" cy="66" r="57" />
      <circle cx="65" cy="66" r="38" strokeWidth="1.8" />
      <g
        fill="currentColor"
        stroke="none"
        fontFamily="Georgia"
        textAnchor="middle"
        fontSize="13"
        fontWeight="bold"
        letterSpacing="3"
      >
        <text>
          <textPath href={"#" + id + "up"} startOffset="50%">
            LISBOA
          </textPath>
        </text>
        <text>
          <textPath href={"#" + id + "dn"} startOffset="50%">
            PORTUGAL
          </textPath>
        </text>
        <text x="65" y="71" fontSize="12" letterSpacing=".6">
          18 FEV 27
        </text>
        <text x="18" y="71">
          ✦
        </text>
        <text x="114" y="71">
          ✦
        </text>
      </g>
      <g strokeWidth="2">
        <path d="M41 58h48m-48 18h48M55 51a10 10 0 0 1 20 0M65 38v-5m-14 9-4-4m32 4 4-4M45 51h40M45 84q5-5 10 0t10 0 10 0 10 0M51 92q4-4 8 0t8 0 8 0" />
        {[0, 9, 18, 27].map((n) => (
          <path
            key={n}
            transform={"translate(0 " + n + ")"}
            d="M101 54c26 16 42-13 78 0"
          />
        ))}
      </g>
    </svg>
  );
}
export function Tram() {
  return (
    <svg
      viewBox="0 0 91 69"
      width="73"
      fill="#f5bd41"
      stroke="#172b3a"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M55 18L26 2H14" fill="none" />
      <rect x="6" y="16" rx="8" width="77" height="41" />
      <path fill="white" d="M4 22q4-10 16-10h50q10 0 15 10ZM11 26h66v15H11z" />
      <path d="M21 26v15m10-15v15m11-15v15m11-15v15m13-15v15M5 53h78M2 58h85" />
      <circle cx="20" cy="61" r="4" fill="#172b3a" />
      <circle cx="68" cy="61" r="4" fill="#172b3a" />
      <circle cx="77" cy="48" r="3" fill="white" />
    </svg>
  );
}
export function Europe({ back = false }: { back?: boolean }) {
  const uid = useId();
  return (
    <div className={"atlas " + (back ? "back" : "")} dir="ltr">
      <svg
        viewBox="0 0 820 384"
        aria-label={back ? "מליסבון לתל אביב" : "מתל אביב לליסבון"}
        role="img"
      >
        <defs>
          <pattern
            id={"grid" + uid}
            width="52"
            height="52"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M52 0H0V52"
              fill="none"
              stroke="#feffed"
              strokeOpacity=".21"
            />
          </pattern>
        </defs>
        <rect width="820" height="384" fill="#adc8cf" />
        <g
          fill="#f2ecd9"
          stroke="#d6c9a9"
          strokeWidth="1.4"
          strokeLinejoin="round"
        >
          <path d="M110 0h710v120l-61-6-22 12-39-18-48 6-51-8-40 21-9 17-22 12 18 14-19 13-44-2 22 21-24 10 9 19-28-18-20-30-50-43-22-35-52 14 18 33 44 38 6 11 23 17-22-4-7 29-14 8 4-26-39-24-34-17-17-22-8-24-16-8-29 11-47-3-16 18-35 17-24 30 5 17-14 11-6 21-46 8-10 19-20-12-27-6 7-24-8-10 9-16 6-37-3-18-7-15 21-9 38 5 53 3 16-52-12-11-2-22-28-11 8-8 44 4 10-18 20-3 41-24Z" />
          <path d="M67 384l32-55 24-8 21-48 26 10 32-7 41-19 50-5 41 2 31-4-16 40 27 12-1 15 32 3 19 20 44 3 22-18 34 5 2 11 45 13 55-2 25 11 17-10 10 9 7-24 10-31 7-42-3-26-18 12-41-7-9 14-34 2-30-12-2-11-26 4-13-23 13-30-8-18 44-6 18-27 24-8 54 14 27-9 39 13 42-4v239Z" />
          <path d="M390 235l32 2-6 15-23-10ZM327 177l9-14 2 23-8 8ZM323 202l14-4-4 32-12 4ZM534 255l39 4-12 6-24-2ZM688 278l27-10-10 12-15 4ZM168 0h44l9 18-32 1-19-6-28 14 13-17Z" />
        </g>
        <rect width="820" height="384" fill={"url(#grid" + uid + ")"} />
        <g
          fill="#446371"
          fontFamily="Georgia"
          fontSize="15"
          letterSpacing="2"
          fontStyle="italic"
        >
          <text x="145" y="189">
            España
          </text>
          <text x="228" y="79">
            France
          </text>
          <text x="356" y="143">
            Italia
          </text>
          <text x="411" y="295">
            Mediterranean Sea
          </text>
        </g>
        <defs>
          <clipPath id={"flight" + uid}>
            <rect className="route-mask" x="0" y="0" width="820" height="384" />
          </clipPath>
        </defs>
        <path
          d="M101 217 Q375 -45 729 328"
          fill="none"
          stroke="#466787"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          opacity=".6"
        />
        <path
          className="arc"
          clipPath={"url(#flight" + uid + ")"}
          d={back ? "M101 217 Q375 -45 729 328" : "M729 328 Q375 -45 101 217"}
          fill="none"
          stroke="#1746a2"
          strokeWidth="3.5"
          pathLength="1"
        />
        {[
          ["LIS", 101, 217],
          ["TLV", 729, 328],
        ].map(([code, x, y]) => (
          <g key={code} transform={"translate(" + x + " " + y + ")"}>
            <circle r="8" stroke="white" strokeWidth="3" fill="#c45233" />
            <text
              y="37"
              fill="#172b3a"
              textAnchor="middle"
              fontSize="25"
              fontWeight="800"
            >
              {code}
            </text>
          </g>
        ))}
        <g
          className="airplane"
          transform={back ? "translate(729 328)" : "translate(101 217)"}
        >
          <Plane
            x="-21"
            y="-21"
            width="42"
            height="42"
            fill="#1746a2"
            color="#1746a2"
            strokeWidth={1}
          />
        </g>
      </svg>
    </div>
  );
}

// One tile, reflected around the centre, repeated at the edge of each spread.
export function Tiles({ id }: { id: string }) {
  return (
    <svg className="tile-border" width="100%" height="42" aria-hidden="true">
      <defs>
        <g id={id + "b"}>
          <path
            d="M0 0q18 0 16 15Q2 18 0 0M18 0q-3 9 3 16q6-7 3-16"
            fill="#1746a2"
          />
          <path d="M2 2q9 2 12 12Q5 11 2 2" fill="#faf7f0" />
          <path d="M2 15Q9 23 16 21Q10 17 2 15" fill="#2e73b5" />
        </g>
        <pattern
          id={id + "t"}
          width="42"
          height="42"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="42"
            height="42"
            fill="#faf7f0"
            stroke="#1746a2"
            strokeWidth=".8"
          />
          {[0, 90, 180, 270].map((a) => (
            <use
              href={"#" + id + "b"}
              key={a}
              transform={"rotate(" + a + " 21 21)"}
            />
          ))}
          <circle cx="21" cy="21" r="5" fill="#1746a2" />
          <circle cx="21" cy="21" r="2.7" fill="#f5bd41" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={"url(#" + id + "t)"} />
    </svg>
  );
}
export function Souvenir() {
  return (
    <div className="souvenir" aria-hidden="true">
      <div className="souvenir-map">
        <Europe />
      </div>
      <div className="stub-end" dir="ltr">
        <span>BOARDING PASS</span>
        <div>
          TLV <Plane /> LIS
        </div>
        <small>18 FEB 2027 · S &amp; E</small>
        <div className="barcode" />
      </div>
    </div>
  );
}
