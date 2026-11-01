import { useId } from "react";
import { RotateCcw } from "lucide-react";
import { MAX_DISTANCE_MM, formatDistance, type PlantType } from "./model";

interface ApparatusProps {
  distanceMm: number;
  plant: PlantType;
  onResetValve: () => void;
}

const ZERO_X = 740;
const PIXELS_PER_MM = 10.25;
const END_X = ZERO_X - MAX_DISTANCE_MM * PIXELS_PER_MM;

export function Apparatus({ distanceMm, plant, onResetValve }: ApparatusProps) {
  const id = useId();
  const travel = Math.max(0, Math.min(MAX_DISTANCE_MM, distanceMm));
  const bubbleX = ZERO_X - travel * PIXELS_PER_MM;
  const bubbleCenter = bubbleX + 18;
  const waterWidth = Math.max(0, bubbleX - 8 - 209);
  const ticks = Array.from({ length: 41 }, (_, index) => index);
  const xerophyte = plant === "xerophyte";

  return (
    <div className="apparatus-wrap">
      <svg
        className="apparatus-svg"
        viewBox="0 0 1000 500"
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
        preserveAspectRatio="xMidYMid meet"
      >
        <title id={`${id}-title`}>Interactive bubble potometer</title>
        <desc id={`${id}-desc`}>
          A detailed leafy {plant} shoot is sealed into a glass potometer. The
          air bubble starts at the reservoir-side zero mark and travels toward
          the angled-cut shoot as water is taken up. A millimetre ruler measures
          its displacement.
        </desc>
        <defs>
          <linearGradient id={`${id}-glass`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#a9d1d0" stopOpacity=".58" />
            <stop offset=".12" stopColor="#effafa" stopOpacity=".78" />
            <stop offset=".42" stopColor="#ffffff" stopOpacity=".96" />
            <stop offset=".72" stopColor="#e4f5f4" stopOpacity=".84" />
            <stop offset="1" stopColor="#a3cecf" stopOpacity=".58" />
          </linearGradient>
          <linearGradient id={`${id}-glass-edge`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".96" />
            <stop offset=".48" stopColor="#d7ece9" stopOpacity=".48" />
            <stop offset="1" stopColor="#6da7aa" stopOpacity=".68" />
          </linearGradient>
          <linearGradient id={`${id}-water`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#b1ebdf" />
            <stop offset=".38" stopColor="#69c9c2" />
            <stop offset="1" stopColor="#398fa0" />
          </linearGradient>
          <linearGradient id={`${id}-bubble`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".62" stopColor="#f6ffff" />
            <stop offset="1" stopColor="#d9f0ee" />
          </linearGradient>
          <linearGradient id={`${id}-leaf`} x1="0" x2=".9" y1="0" y2="1">
            <stop offset="0" stopColor={xerophyte ? "#d4d593" : "#c8e6a0"} />
            <stop offset=".28" stopColor={xerophyte ? "#a9bb72" : "#8ec87a"} />
            <stop offset=".67" stopColor={xerophyte ? "#789754" : "#51975d"} />
            <stop offset="1" stopColor={xerophyte ? "#3f6547" : "#2b6247"} />
          </linearGradient>
          <linearGradient id={`${id}-stem`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#315b40" />
            <stop offset=".45" stopColor="#6e9b60" />
            <stop offset="1" stopColor="#355f42" />
          </linearGradient>
          <linearGradient id={`${id}-rubber`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#243e38" />
            <stop offset=".45" stopColor="#54736a" />
            <stop offset="1" stopColor="#304a43" />
          </linearGradient>
          <radialGradient id={`${id}-glow`} cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#e3efe5" stopOpacity=".95" />
            <stop offset="1" stopColor="#e3efe5" stopOpacity="0" />
          </radialGradient>
          <pattern id={`${id}-dots`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r=".8" fill="#cbd9ce" />
          </pattern>
          <filter id={`${id}-plant-shadow`} x="-25%" y="-20%" width="150%" height="150%">
            <feDropShadow dx="1" dy="7" stdDeviation="6" floodColor="#274b35" floodOpacity=".23" />
          </filter>
          <filter id={`${id}-tube-shadow`} x="-5%" y="-30%" width="110%" height="170%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#3b6c6d" floodOpacity=".14" />
          </filter>
          <clipPath id={`${id}-water-clip`}>
            <rect x="209" y="326" width="572" height="22" rx="10" />
          </clipPath>
          <marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
            <path d="M0 0 L8 4 L0 8Z" fill="#527d77" />
          </marker>
        </defs>

        {/* Softly gridded drawing field, like a botanical lab plate. */}
        <rect x="0" y="0" width="1000" height="500" rx="24" fill="#f0f5ed" />
        <rect x="18" y="18" width="964" height="400" rx="20" fill={`url(#${id}-dots)`} opacity=".24" />
        <ellipse cx="205" cy="184" rx="150" ry="170" fill={`url(#${id}-glow)`} opacity=".9" />
        <ellipse cx="499" cy="228" rx="465" ry="228" fill={`url(#${id}-glow)`} />
        <path d="M0 420 C185 407 355 428 523 417 C705 405 851 427 1000 414 V500 H0Z" fill="#e7eee3" />
        <path d="M45 445 H955" stroke="#d0ddce" strokeWidth="2" />
        <text x="52" y="470" className="svg-micro">IB BIOLOGY · LEAF GAS-EXCHANGE INVESTIGATION</text>

        {/* Shoot: curved stem, petioles, sculpted leaves, midribs and fine veins. */}
        <g className="shoot-art" filter={`url(#${id}-plant-shadow)`}>
          <path d="M209 285 C207 246 214 215 205 176 C199 147 204 123 198 104" fill="none" stroke={`url(#${id}-stem)`} strokeWidth="9" strokeLinecap="round" />
          <path d="M207 215 C177 199 153 179 128 161 M206 186 C235 165 253 150 273 130 M206 246 C178 233 160 225 139 209 M204 157 C185 141 170 131 155 119 M201 126 C217 111 226 102 235 89 M208 229 C235 218 254 211 276 205" fill="none" stroke={`url(#${id}-stem)`} strokeWidth="3.4" strokeLinecap="round" />

          <path d="M126 160 C139 133 166 133 185 149 C198 159 205 175 208 190 C180 189 150 182 126 160Z" fill={`url(#${id}-leaf)`} stroke="#467552" strokeWidth="1.4" />
          <path d="M209 184 C222 158 247 145 277 132 C278 160 268 182 249 195 C234 203 219 199 209 184Z" fill={`url(#${id}-leaf)`} stroke="#467552" strokeWidth="1.4" />
          <path d="M138 207 C151 187 176 189 195 206 C204 215 207 229 207 242 C179 240 155 229 138 207Z" fill={`url(#${id}-leaf)`} stroke="#467552" strokeWidth="1.3" />
          <path d="M156 119 C166 94 188 88 206 103 C215 111 219 126 219 140 C194 138 174 132 156 119Z" fill={`url(#${id}-leaf)`} stroke="#467552" strokeWidth="1.2" />
          <path d="M233 88 C231 67 244 54 257 59 C265 73 255 89 236 103Z" fill={`url(#${id}-leaf)`} stroke="#467552" strokeWidth="1.2" />
          <path d="M208 229 C228 208 253 209 276 223 C263 245 239 256 215 249 C209 244 207 237 208 229Z" fill={`url(#${id}-leaf)`} stroke="#467552" strokeWidth="1.3" />
          <path d="M205 252 C186 235 164 237 149 253 C163 274 185 279 204 267 C208 262 208 257 205 252Z" fill={`url(#${id}-leaf)`} stroke="#467552" strokeWidth="1.25" />

          <path d="M132 160 C157 169 181 178 205 185 M211 187 C234 169 253 150 274 134 M143 207 C164 217 184 225 203 238 M160 120 C180 127 197 133 216 138 M211 233 C233 230 253 226 273 224 M153 253 C171 259 187 263 203 266" fill="none" stroke="#d9efbd" strokeWidth="1.55" opacity=".92" />
          <path d="M140 163 Q157 157 174 166 M151 172 Q169 166 187 175 M164 178 Q181 175 196 182 M220 181 Q239 166 255 153 M232 190 Q249 181 264 165 M147 211 Q163 204 179 212 M159 221 Q177 215 193 230 M174 112 Q190 106 204 119 M182 126 Q199 120 211 135 M219 236 Q239 225 259 222 M232 243 Q248 237 265 230 M159 249 Q174 245 188 254 M166 260 Q183 252 195 258" fill="none" stroke="#d6edb7" strokeWidth="1" opacity=".78" />
          <path d="M207 213 C210 213 213 215 214 218 M205 243 C208 243 211 245 212 248 M202 183 C205 183 208 185 209 188 M201 155 C204 155 207 157 208 160 M204 258 C207 258 209 260 210 263" fill="none" stroke="#c7df9c" strokeWidth="2" strokeLinecap="round" opacity=".88" />
          <path d="M132 158 Q149 141 170 143 M214 185 Q236 155 269 137 M152 206 Q172 191 192 201 M214 232 Q240 210 269 223" fill="none" stroke="#eef8d9" strokeWidth="1" strokeLinecap="round" opacity=".48" />
        </g>

        {/* Angled stem cut and airtight rubber union. */}
        <path d="M198 280 L221 291" stroke="#fbf2e6" strokeWidth="10" strokeLinecap="round" />
        <path d="M197 280 L222 291" stroke="#b87954" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M201 282 L217 290" stroke="#e2b18b" strokeWidth="1" strokeLinecap="round" />
        <text x="58" y="290" className="svg-label">Angled cut shoot</text>
        <path d="M139 287 H182 L198 282" className="svg-leader" />
        <text x="69" y="335" className="svg-label">Rubber seal</text>
        <path d="M140 332 H175 L189 309" className="svg-leader" />
        <text x="85" y="253" className="svg-micro">{xerophyte ? "XEROPHYTE · WATER-CONSERVING" : "MESOPHYTE · STANDARD SHOOT"}</text>
        <rect x="189" y="293" width="39" height="32" rx="9" fill={`url(#${id}-rubber)`} stroke="#314a42" strokeWidth="1.2" />
        <path d="M194 297 V320 M223 297 V320" stroke="#8aa59a" strokeWidth="1.3" opacity=".75" />
        <rect x="196" y="298" width="24" height="6" rx="3" fill="#8fa69b" opacity=".5" />
        <circle cx="208.5" cy="310" r="2.4" fill="#b6e1d7" opacity=".9" />

        {/* Glass path, shown with a soft drop shadow and layered reflections. */}
        <path d="M208 325 V336 Q208 337 217 337 H780" fill="none" stroke="#86aaac" strokeWidth="33" strokeLinecap="round" strokeLinejoin="round" opacity=".62" filter={`url(#${id}-tube-shadow)`} />
        <path d="M208 325 V336 Q208 337 217 337 H780" fill="none" stroke={`url(#${id}-glass)`} strokeWidth="29" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M208 325 V336 Q208 337 217 337 H780" fill="none" stroke={`url(#${id}-water)`} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" opacity=".8" />
        <path d="M228 326 H770" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity=".73" />
        <path d="M231 349 H770" fill="none" stroke="#398b95" strokeWidth="1.2" strokeLinecap="round" opacity=".48" />

        {/* Horizontal capillary, water column and mobile air bubble. */}
        <rect x="222" y="321" width="562" height="32" rx="16" fill={`url(#${id}-glass)`} stroke="#77a3a5" strokeWidth="2" filter={`url(#${id}-tube-shadow)`} />
        <rect x="227" y="324" width="552" height="26" rx="13" fill="#e8f7f4" opacity=".42" />
        <g clipPath={`url(#${id}-water-clip)`}>
          <rect x="209" y="326" width={waterWidth} height="22" fill={`url(#${id}-water)`} opacity=".92" />
          <path d={`M211 329 H${Math.max(212, bubbleX - 10)}`} stroke="#d5fff1" strokeWidth="1.4" opacity=".82" />
        </g>
        <rect x={bubbleX} y="326" width="36" height="22" rx="11" fill={`url(#${id}-bubble)`} stroke="#438d91" strokeWidth="1.8" className="air-bubble" />
        <ellipse cx={bubbleX + 9} cy="331" rx="5" ry="2.4" fill="#ffffff" opacity=".98" />
        <ellipse cx={bubbleX + 27} cy="342" rx="2.3" ry="1.2" fill="#d9f3ef" opacity=".95" />
        <path d={`M${bubbleCenter} 314 V306`} stroke="#528b88" strokeDasharray="2.5 3.5" strokeWidth="1.2" />
        <text x={Math.min(bubbleCenter, 775)} y="299" textAnchor="middle" className="svg-micro svg-bubble-label">AIR BUBBLE</text>
        <text x="258" y="306" className="svg-label">Horizontal capillary</text>
        <path d="M344 309 L355 320" className="svg-leader" />
        <text x="215" y="371" className="svg-micro">WATER COLUMN</text>
        <text x="537" y="291" textAnchor="middle" className="svg-direction-label">UPTAKE DRAWS BUBBLE TO SHOOT</text>
        <path d="M582 297 H491" fill="none" stroke="#5e8880" strokeWidth="1.5" markerEnd={`url(#${id}-arrow)`} />

        {/* Graduated millimetre scale: zero is by the reservoir; values grow toward the shoot. */}
        <rect x={END_X - 7} y="358" width={ZERO_X - END_X + 14} height="53" rx="7" fill="#e8efe8" opacity=".88" />
        <path d={`M${END_X} 365 H${ZERO_X}`} stroke="#496257" strokeWidth="1.5" />
        <path d={`M${ZERO_X} 360 V409 M${END_X} 360 V409`} stroke="#819188" strokeWidth="1" />
        {ticks.map((tick) => {
          const x = ZERO_X - tick * PIXELS_PER_MM;
          const major = tick % 5 === 0;
          return (
            <g key={tick}>
              <path d={`M${x} 366 V${major ? 382 : 375}`} stroke="#5d7166" strokeWidth={major ? 1.2 : 0.75} />
              {major && <text x={x} y="397" textAnchor="middle" className="svg-ruler-number">{tick}</text>}
            </g>
          );
        })}
        <text x="766" y="397" className="svg-micro">mm</text>
        <text x={ZERO_X - 7} y="424" textAnchor="end" className="svg-micro">0 mm · RESERVOIR END</text>
        <text x={END_X + 7} y="424" textAnchor="start" className="svg-micro">40 mm · SHOOT END</text>

        {/* Glass water reservoir with a visible meniscus and volume graduations. */}
        <rect x="776" y="164" width="92" height="181" rx="15" fill={`url(#${id}-glass)`} opacity=".64" />
        <path d="M776 191 V174 Q776 160 790 160 H854 Q868 160 868 174 V318 Q868 340 850 345 H779" fill="none" stroke="#6f999b" strokeWidth="3.6" />
        <path d="M782 253 Q823 246 862 253 V318 Q862 332 848 338 H788Z" fill={`url(#${id}-water)`} opacity=".84" />
        <path d="M782 253 Q823 246 862 253" fill="none" stroke="#e6fff4" strokeWidth="2.2" opacity=".96" />
        <path d="M776 250 Q822 242 868 250" stroke="#58a6ab" strokeWidth="1.2" strokeDasharray="3 3" fill="none" />
        <path d="M787 178 V236 M799 176 V229 M851 177 V237 M859 181 V238" stroke="#ffffff" strokeWidth="2.8" opacity=".78" strokeLinecap="round" />
        <path d="M783 273 H801 M783 293 H796 M783 313 H801 M846 273 H861 M850 293 H861 M846 313 H861" stroke="#e7fbef" strokeWidth="1.35" opacity=".9" />
        <path d="M776 171 H868" stroke="#729b9e" strokeWidth="3.4" strokeLinecap="round" />
        <rect x="793" y="156" width="58" height="10" rx="4" fill="#5d8182" />
        <rect x="800" y="158" width="44" height="3" rx="1.5" fill="#bad5d1" opacity=".8" />
        <text x="878" y="229" className="svg-label">Water</text>
        <text x="878" y="246" className="svg-label">reservoir</text>
        <path d="M868 235 H878" className="svg-leader" />

        {/* Reset stopcock and its tactile plunger. */}
        <rect x="804" y="351" width="36" height="11" rx="4" fill="#385a50" />
        <path d="M822 362 V378" stroke="#42685d" strokeWidth="4" strokeLinecap="round" />
        <rect x="810" y="374" width="24" height="12" rx="4" fill="#9bad9f" stroke="#738a7b" strokeWidth="1" />
        <path d="M815 377 H829" stroke="#eaf0e8" strokeWidth="1.5" strokeLinecap="round" />
        <text x="859" y="372" className="svg-micro">RESET VALVE</text>
        <text x="605" y="467" className="svg-micro">GLASS POTOMETER · SEALED SYSTEM</text>

        {/* Instrument-style digital readout. */}
        <rect x="711" y="54" width="219" height="49" rx="12" fill="#ffffff" stroke="#d6e3d9" />
        <circle cx="733" cy="78" r="5" fill="#68a275" />
        <circle cx="733" cy="78" r="8" fill="#68a275" opacity=".12" />
        <text x="748" y="75" className="svg-micro">BUBBLE DISPLACEMENT</text>
        <text x="748" y="92" className="svg-position-value">{formatDistance(travel)} <tspan>mm</tspan></text>
      </svg>
      <div className="apparatus-controls">
        <div className="apparatus-note">
          <span className="valve-dot" />
          <span>Reset to 0 mm at the reservoir; uptake draws the bubble toward the shoot.</span>
        </div>
        <button
          className="button button-secondary reset-valve"
          onClick={onResetValve}
          type="button"
          aria-label="Reset valve: return the air bubble to zero millimetres"
        >
          <RotateCcw size={15} strokeWidth={2.2} />
          Reset valve
        </button>
      </div>
    </div>
  );
}
