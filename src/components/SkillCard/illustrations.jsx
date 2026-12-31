// Small hand-drawn pictures, one per toolbox compartment. Colours come from
// SkillCard.css classes so they follow the season.

function Languages() {
  return (
    <>
      <path className="skillart__soft skillart__line" d="M10 16c0-5 4-8 9-8h34c5 0 9 3 9 8v18c0 5-4 8-9 8H30l-10 9 2-9h-3c-5 0-9-3-9-8z" />
      <path className="skillart__ink" d="M27 20l-6 5 6 5M43 20l6 5-6 5M37 17l-4 16" />
      <g className="skillart__bob">
        <path className="skillart__paper skillart__line" d="M44 44c0-5 4-8 9-8h27c5 0 9 3 9 8v13c0 5-4 8-9 8h-1l1 8-9-8H53c-5 0-9-3-9-8z" />
        <path className="skillart__ink" d="M58 44c-3 0-3 2-3 4s0 3-2 3c2 0 2 1 2 3s0 4 3 4M75 44c3 0 3 2 3 4s0 3 2 3c-2 0-2 1-2 3s0 4-3 4" />
      </g>
    </>
  );
}

function Frontend() {
  return (
    <>
      <rect className="skillart__paper skillart__line" x="8" y="10" width="64" height="50" rx="7" />
      <path className="skillart__soft" d="M9 17a6 6 0 0 1 6-6h50a6 6 0 0 1 6 6v3H9z" />
      <path className="skillart__ink" d="M8 21h64" />
      <circle className="skillart__dot" cx="16" cy="16" r="2" />
      <circle className="skillart__dot" cx="23" cy="16" r="2" />
      <rect className="skillart__accent" x="16" y="28" width="22" height="16" rx="4" />
      <path className="skillart__ink" d="M44 30h18M44 37h12M16 51h40" />
      <g className="skillart__sway">
        <path className="skillart__line skillart__wood" d="M66 70l14-26 5 3-14 26z" />
        <path className="skillart__accent skillart__line" d="M80 44l4-9c1-2 4-2 5 0 1 1 1 3 0 4l-4 8z" />
        <path className="skillart__soft skillart__line" d="M66 70c-2 4-6 5-9 4 3-2 3-5 5-7z" />
      </g>
    </>
  );
}

// A cog centred on 0,0: `teeth` flat-topped teeth between radius `inner` and `outer`.
function cog(teeth, inner, outer) {
  const step = (Math.PI * 2) / teeth;
  const pt = (a, r) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    d += `${i ? 'L' : 'M'}${pt(a, inner)}L${pt(a + step * 0.12, outer)}L${pt(a + step * 0.42, outer)}L${pt(a + step * 0.54, inner)}`;
  }
  return `${d}Z`;
}

const COG = cog(8, 12, 16);

function Backend() {
  return (
    <>
      <rect className="skillart__soft skillart__line" x="8" y="12" width="44" height="16" rx="5" />
      <rect className="skillart__soft skillart__line" x="8" y="32" width="44" height="16" rx="5" />
      <rect className="skillart__soft skillart__line" x="8" y="52" width="44" height="16" rx="5" />
      <circle className="skillart__dot" cx="17" cy="20" r="2.2" />
      <circle className="skillart__dot" cx="17" cy="40" r="2.2" />
      <circle className="skillart__dot" cx="17" cy="60" r="2.2" />
      <path className="skillart__ink" d="M27 20h16M27 40h12M27 60h16" />
      <g transform="translate(70 32)">
        <g className="skillart__spin">
          <path className="skillart__paper skillart__line" d={COG} />
          <circle className="skillart__accent skillart__line" cx="0" cy="0" r="5" />
        </g>
      </g>
      <g transform="translate(78 60) scale(0.6)">
        <g className="skillart__spin skillart__spin--back">
          <path className="skillart__accent skillart__line" d={COG} />
          <circle className="skillart__paper skillart__line" cx="0" cy="0" r="5" />
        </g>
      </g>
    </>
  );
}

function Databases() {
  return (
    <>
      <path className="skillart__glass skillart__line" d="M20 18h40v48c0 5-4 8-9 8H29c-5 0-9-3-9-8z" />
      <rect className="skillart__wood skillart__line" x="17" y="9" width="46" height="10" rx="4" />
      <g className="skillart__bob">
        <ellipse className="skillart__accent skillart__line" cx="40" cy="62" rx="13" ry="4" />
        <path className="skillart__accent skillart__line" d="M27 52v10c0 2 6 4 13 4s13-2 13-4V52" />
        <ellipse className="skillart__soft skillart__line" cx="40" cy="52" rx="13" ry="4" />
        <path className="skillart__soft skillart__line" d="M27 40v12c0 2 6 4 13 4s13-2 13-4V40" />
        <ellipse className="skillart__paper skillart__line" cx="40" cy="40" rx="13" ry="4" />
      </g>
      <rect className="skillart__paper skillart__line" x="56" y="32" width="26" height="15" rx="3" transform="rotate(8 69 39)" />
      <path className="skillart__ink" d="M61 38h15M61 43h10" transform="rotate(8 69 39)" />
      <path className="skillart__ink" d="M52 22c3 2 3 6 2 9" />
    </>
  );
}

function Tools() {
  return (
    <>
      <path className="skillart__soft skillart__line" d="M14 66l38-38c-2-6 0-12 6-15 4-2 8-2 11 0l-9 9 2 6 6 2 9-9c2 3 2 7 0 11-3 6-9 8-15 6L24 76c-3 3-7 3-10 0s-3-7 0-10z" />
      <circle className="skillart__paper skillart__line" cx="19" cy="71" r="2.5" />
      <path className="skillart__wood skillart__line" d="M20 22l6-6 42 42-6 6z" />
      <path className="skillart__accent skillart__line" d="M20 22l6-6-4-4c-2-2-4-2-6 0s-2 4 0 6z" />
      <path className="skillart__paper skillart__line" d="M68 58l-6 6 12 4z" />
      <path className="skillart__twinkle skillart__accent" d="M84 14l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
      <path className="skillart__twinkle skillart__twinkle--late skillart__soft" d="M80 72l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" />
    </>
  );
}

const art = {
  languages: Languages,
  frontend: Frontend,
  backend: Backend,
  databases: Databases,
  tools: Tools,
};

export function CompartmentArt({ group, className }) {
  const Art = art[group];
  return (
    <svg className={className} viewBox="0 0 96 80" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
