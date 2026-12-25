import type { DrawingVariant } from '@/data/site-data';

export function HeroElevationSchematic() {
  return (
    <div className="relative border border-[#2B3036] bg-[#1E2328] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-[#2B3036] pb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#AEB5BD]">
        <span>Section A-A · Steel &amp; CLT Frame</span>
        <span className="tabular-nums text-[#E6A44C]">Scale 1/8&quot; = 1&apos;-0&quot;</span>
      </div>

      <svg
        viewBox="0 0 520 390"
        className="h-auto w-full"
        role="img"
        aria-label="Architectural cross-section elevation drawing showing four structural stories, cantilevered roof deck, concrete core, and elevation datum markers"
      >
        {/* Background drafting grid */}
        <defs>
          <pattern id="draft-grid" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M 26 0 L 0 0 0 26" fill="none" stroke="#282F36" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="520" height="390" fill="url(#draft-grid)" />

        {/* Vertical structural column axes A - E */}
        {[
          { x: 96, label: 'A' },
          { x: 184, label: 'B' },
          { x: 272, label: 'C' },
          { x: 360, label: 'D' },
          { x: 448, label: 'E' },
        ].map((axis) => (
          <g key={axis.label}>
            <line
              x1={axis.x}
              y1="38"
              x2={axis.x}
              y2="342"
              stroke="#3B434C"
              strokeWidth="0.9"
              strokeDasharray="4 4"
            />
            <circle cx={axis.x} cy="24" r="11" fill="#15181B" stroke="#E6A44C" strokeWidth="1.2" />
            <text
              x={axis.x}
              y="28"
              textAnchor="middle"
              fill="#F4F3F0"
              fontSize="10"
              fontWeight="600"
              fontFamily="var(--font-dm-sans), sans-serif"
            >
              {axis.label}
            </text>
          </g>
        ))}

        {/* Horizontal elevation datum lines */}
        {[
          { y: 74, label: "+44'-0\"", name: 'ROOF DECK' },
          { y: 152, label: "+29'-0\"", name: 'LEVEL 03' },
          { y: 230, label: "+14'-6\"", name: 'LEVEL 02' },
          { y: 308, label: "+0'-0\"", name: 'GRADE' },
        ].map((lvl) => (
          <g key={lvl.label}>
            <line x1="68" y1={lvl.y} x2="486" y2={lvl.y} stroke="#384049" strokeWidth="0.8" />
            <text
              x="62"
              y={lvl.y + 3}
              textAnchor="end"
              fill="#AEB5BD"
              fontSize="9"
              fontFamily="var(--font-dm-sans), sans-serif"
            >
              {lvl.label}
            </text>
            <text
              x="62"
              y={lvl.y + 13}
              textAnchor="end"
              fill="#7A828C"
              fontSize="7"
              letterSpacing="0.06em"
              fontFamily="var(--font-dm-sans), sans-serif"
            >
              {lvl.name}
            </text>
          </g>
        ))}

        {/* Concrete footing & foundation slab */}
        <rect x="82" y="308" width="380" height="16" fill="#2B323A" stroke="#7A828C" strokeWidth="1.1" />
        <rect x="86" y="324" width="22" height="22" fill="#22282E" stroke="#68707A" strokeWidth="1" />
        <rect x="174" y="324" width="22" height="22" fill="#22282E" stroke="#68707A" strokeWidth="1" />
        <rect x="262" y="324" width="22" height="22" fill="#22282E" stroke="#68707A" strokeWidth="1" />
        <rect x="350" y="324" width="22" height="22" fill="#22282E" stroke="#68707A" strokeWidth="1" />
        <rect x="438" y="324" width="22" height="22" fill="#22282E" stroke="#68707A" strokeWidth="1" />

        {/* Central concrete shear core */}
        <rect x="268" y="64" width="24" height="244" fill="#323A43" stroke="#9AA3AD" strokeWidth="1.1" />
        <line x1="274" y1="64" x2="274" y2="308" stroke="#22282E" strokeWidth="0.7" />
        <line x1="286" y1="64" x2="286" y2="308" stroke="#22282E" strokeWidth="0.7" />

        {/* Primary steel columns */}
        {[96, 184, 360, 448].map((x) => (
          <rect
            key={x}
            x={x - 3}
            y="74"
            width="6"
            height="234"
            fill="#F4F3F0"
            fillOpacity="0.88"
          />
        ))}

        {/* Floor slabs (CLT deck profile) */}
        <rect x="92" y="226" width="360" height="8" fill="#C77D20" fillOpacity="0.9" />
        <rect x="92" y="148" width="360" height="8" fill="#C77D20" fillOpacity="0.9" />
        {/* Cantilevered roof deck */}
        <rect x="70" y="69" width="406" height="9" fill="#F4F3F0" />
        <rect x="70" y="78" width="406" height="3" fill="#C77D20" />

        {/* Architectural diagonal steel cross-bracing */}
        <g stroke="#E6A44C" strokeWidth="1.5" strokeOpacity="0.85">
          <line x1="184" y1="308" x2="268" y2="234" />
          <line x1="184" y1="234" x2="268" y2="308" />
          <line x1="360" y1="226" x2="448" y2="156" />
          <line x1="360" y1="156" x2="448" y2="226" />
        </g>

        {/* Glazing mullions (subtle elevation lines) */}
        <g stroke="#7A828C" strokeWidth="0.7" strokeOpacity="0.65">
          <line x1="125" y1="156" x2="125" y2="226" />
          <line x1="155" y1="156" x2="155" y2="226" />
          <line x1="389" y1="78" x2="389" y2="148" />
          <line x1="418" y1="78" x2="418" y2="148" />
          <line x1="125" y1="78" x2="125" y2="148" />
          <line x1="155" y1="78" x2="155" y2="148" />
        </g>

        {/* Ground plane */}
        <line x1="18" y1="308" x2="498" y2="308" stroke="#F4F3F0" strokeWidth="1.8" />

        {/* Overall horizontal dimension tick */}
        <line x1="96" y1="364" x2="448" y2="364" stroke="#E6A44C" strokeWidth="1" />
        <line x1="96" y1="358" x2="96" y2="370" stroke="#E6A44C" strokeWidth="1" />
        <line x1="448" y1="358" x2="448" y2="370" stroke="#E6A44C" strokeWidth="1" />
        <rect x="228" y="355" width="88" height="17" fill="#1E2328" />
        <text
          x="272"
          y="367"
          textAnchor="middle"
          fill="#E6A44C"
          fontSize="10"
          fontWeight="600"
          fontFamily="var(--font-dm-sans), sans-serif"
        >
          112&apos;-0&quot; CLEAR SPAN
        </text>
      </svg>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#2B3036] pt-3 text-[11px] text-[#AEB5BD]">
        <div>
          <span className="block text-[10px] uppercase tracking-[0.08em] text-[#8B939C]">
            Structure
          </span>
          <span className="font-medium text-[#F4F3F0]">W14 Steel / CLT</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-[0.08em] text-[#8B939C]">
            Wind Load
          </span>
          <span className="tabular-nums font-medium text-[#F4F3F0]">115 MPH Vult</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-[0.08em] text-[#8B939C]">
            Sheet Ref
          </span>
          <span className="tabular-nums font-medium text-[#E6A44C]">S-204 Rev. 3</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectBlueprintPlate({
  variant,
  code,
  dark = false,
}: {
  variant: DrawingVariant;
  code: string;
  dark?: boolean;
}) {
  const bg = dark ? '#1E2328' : '#ECEAE4';
  const grid = dark ? '#293038' : '#DFDCD4';
  const stroke = dark ? '#F4F3F0' : '#15181B';
  const strokeMuted = dark ? '#7E8791' : '#6A7178';
  const fillLight = dark ? '#2A3138' : '#F8F7F4';
  const accent = '#C77D20';

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#D5D2CA]"
      style={{
        backgroundColor: bg,
        borderColor: dark ? '#2B3036' : '#D5D2CA',
      }}
    >
      <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern
            id={`plate-grid-${code}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={grid} strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="400" height="250" fill={`url(#plate-grid-${code})`} />

        {/* Corner framing marks */}
        <path
          d="M14 26V14H26 M374 14H386V26 M14 224V236H26 M374 236H386V224"
          fill="none"
          stroke={strokeMuted}
          strokeWidth="1"
          opacity="0.7"
        />

        {/* Ground line */}
        <line x1="28" y1="204" x2="372" y2="204" stroke={stroke} strokeWidth="1.6" />

        {variant === 'atrium' && (
          <g>
            {/* 5-story mass timber atrium */}
            <rect x="64" y="64" width="272" height="140" fill={fillLight} stroke={stroke} strokeWidth="1.5" />
            <rect x="158" y="64" width="84" height="140" fill={bg} stroke={accent} strokeWidth="1.5" />
            {[92, 120, 148, 176].map((y) => (
              <g key={y}>
                <line x1="64" y1={y} x2="158" y2={y} stroke={stroke} strokeWidth="1" />
                <line x1="242" y1={y} x2="336" y2={y} stroke={stroke} strokeWidth="1" />
              </g>
            ))}
            {[95, 126, 274, 305].map((x) => (
              <line key={x} x1={x} y1="64" x2={x} y2="204" stroke={strokeMuted} strokeWidth="0.8" />
            ))}
            <line x1="158" y1="64" x2="242" y2="204" stroke={strokeMuted} strokeWidth="0.9" strokeDasharray="3 3" />
            <line x1="242" y1="64" x2="158" y2="204" stroke={strokeMuted} strokeWidth="0.9" strokeDasharray="3 3" />
            <rect x="54" y="56" width="292" height="8" fill={stroke} />
          </g>
        )}

        {variant === 'cantilever' && (
          <g>
            {/* Sloped hillside & cantilevered home */}
            <path d="M28 168 L176 204 L28 204 Z" fill={strokeMuted} fillOpacity="0.22" />
            <line x1="28" y1="168" x2="176" y2="204" stroke={strokeMuted} strokeWidth="1.2" />
            <rect x="86" y="128" width="116" height="76" fill={fillLight} stroke={stroke} strokeWidth="1.5" />
            <rect x="136" y="76" width="206" height="52" fill={fillLight} stroke={stroke} strokeWidth="1.5" />
            <rect x="136" y="128" width="206" height="6" fill={accent} />
            <line x1="202" y1="76" x2="202" y2="128" stroke={strokeMuted} strokeWidth="1" />
            <line x1="268" y1="76" x2="268" y2="128" stroke={strokeMuted} strokeWidth="1" />
            <line x1="308" y1="76" x2="308" y2="128" stroke={strokeMuted} strokeWidth="1" />
            <rect x="128" y="68" width="222" height="8" fill={stroke} />
            <line x1="202" y1="178" x2="342" y2="178" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
          </g>
        )}

        {variant === 'foundry' && (
          <g>
            {/* Sawtooth historic masonry foundry */}
            <path
              d="M58 204 V108 L128 72 V108 L198 72 V108 L268 72 V108 L338 72 V204 Z"
              fill={fillLight}
              stroke={stroke}
              strokeWidth="1.5"
            />
            {[94, 152, 210, 268].map((x) => (
              <path
                key={x}
                d={`M${x} 204 V142 A18 18 0 0 1 ${x + 36} 142 V204`}
                fill={bg}
                stroke={stroke}
                strokeWidth="1.2"
              />
            ))}
            <rect x="58" y="114" width="280" height="5" fill={accent} />
            {[128, 198, 268].map((x) => (
              <line key={x} x1={x} y1="72" x2={x} y2="114" stroke={strokeMuted} strokeWidth="0.9" />
            ))}
          </g>
        )}

        {variant === 'timber' && (
          <g>
            {/* Precision lab & engineering pavilion */}
            <rect x="54" y="102" width="292" height="102" fill={fillLight} stroke={stroke} strokeWidth="1.5" />
            <rect x="54" y="102" width="292" height="14" fill={stroke} />
            <rect x="54" y="116" width="292" height="4" fill={accent} />
            {[102, 150, 198, 246, 294].map((x) => (
              <line key={x} x1={x} y1="120" x2={x} y2="204" stroke={stroke} strokeWidth="1.1" />
            ))}
            <line x1="150" y1="204" x2="198" y2="120" stroke={accent} strokeWidth="1.2" />
            <line x1="150" y1="120" x2="198" y2="204" stroke={accent} strokeWidth="1.2" />
            <line x1="54" y1="162" x2="346" y2="162" stroke={strokeMuted} strokeWidth="0.9" />
          </g>
        )}

        {variant === 'courtyard' && (
          <g>
            {/* Inward courtyard concrete residence */}
            <rect x="56" y="96" width="96" height="108" fill={fillLight} stroke={stroke} strokeWidth="1.5" />
            <rect x="248" y="96" width="96" height="108" fill={fillLight} stroke={stroke} strokeWidth="1.5" />
            <rect x="152" y="146" width="96" height="58" fill={bg} stroke={strokeMuted} strokeWidth="1.1" />
            <rect x="152" y="96" width="96" height="6" fill={accent} />
            <line x1="88" y1="96" x2="88" y2="204" stroke={strokeMuted} strokeWidth="0.9" />
            <line x1="280" y1="96" x2="280" y2="204" stroke={strokeMuted} strokeWidth="0.9" />
            <line x1="152" y1="176" x2="248" y2="176" stroke={strokeMuted} strokeWidth="0.8" />
          </g>
        )}

        {variant === 'hall' && (
          <g>
            {/* Bowstring timber truss freight depot */}
            <path
              d="M56 124 Q200 44 344 124"
              fill="none"
              stroke={stroke}
              strokeWidth="2.2"
            />
            <rect x="56" y="124" width="288" height="80" fill={fillLight} stroke={stroke} strokeWidth="1.5" />
            <line x1="56" y1="124" x2="344" y2="124" stroke={accent} strokeWidth="3" />
            {[104, 152, 200, 248, 296].map((x) => {
              const t = (x - 200) / 144;
              const yTop = 84 + 40 * t * t;
              return (
                <g key={x}>
                  <line x1={x} y1={yTop} x2={x} y2="124" stroke={strokeMuted} strokeWidth="1" />
                  <line x1={x} y1="124" x2={x} y2="204" stroke={strokeMuted} strokeWidth="0.8" />
                </g>
              );
            })}
            <rect x="164" y="152" width="72" height="52" fill={bg} stroke={stroke} strokeWidth="1.2" />
          </g>
        )}

        {/* Sheet tag */}
        <rect x="24" y="21" width="66" height="19" fill={dark ? '#15181B' : '#15181B'} />
        <text
          x="57"
          y="34"
          textAnchor="middle"
          fill="#E6A44C"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.06em"
          fontFamily="var(--font-dm-sans), sans-serif"
        >
          {code}
        </text>
      </svg>
    </div>
  );
}
