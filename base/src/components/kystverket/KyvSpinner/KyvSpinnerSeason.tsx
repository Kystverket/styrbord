import type { ReactElement } from 'react';
import classes from './KyvSpinner.module.css';

export type KyvSpinnerSeason = 'lucia' | 'christmas' | 'easter' | 'constitution-day' | 'midsummer' | 'halloween';

/**
 * Hvor i scenen pynten tegnes: `sky` bak øya, `ground` på øya foran bakerste bølge men bak fyret,
 * `front` helt øverst — over fyret og strålen.
 */
export type SeasonSlot = 'sky' | 'ground' | 'front';

/** Påskedag etter den anonyme gregorianske algoritmen (Meeus/Jones/Butcher). */
const easterSunday = (year: number): Date => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
};

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Høytiden for en gitt dato, i lokal tid:
 * - `lucia`: 13. desember
 * - `christmas`: 1. desember–6. januar (utenom 13. desember)
 * - `easter`: palmesøndag–2. påskedag
 * - `constitution-day`: 17. mai
 * - `midsummer`: 23. juni (sankthansaften)
 * - `halloween`: 31. oktober
 */
export const seasonForDate = (date: Date): KyvSpinnerSeason | undefined => {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (month === 12 && day === 13) return 'lucia';
  if (month === 12 || (month === 1 && day <= 6)) return 'christmas';
  if (month === 5 && day === 17) return 'constitution-day';
  if (month === 6 && day === 23) return 'midsummer';
  if (month === 10 && day === 31) return 'halloween';

  const today = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const easter = easterSunday(date.getFullYear()).getTime();
  // Math.round tåler sommertidsskiftet, som gjør én dag 23 timer lang.
  const daysFromEaster = Math.round((today - easter) / DAY_MS);
  if (daysFromEaster >= -7 && daysFromEaster <= 1) return 'easter';

  return undefined;
};

/**
 * Hvordan fyret ser ut i en høytid. Alt er valgfritt; det som mangler tegnes som vanlig.
 * - `tower`: CSS-klasse for tårnets fyll (erstatter hvitt tårn med røde striper)
 * - `paint`: mønster på tårnet, klippet til tårnets form
 * - `lantern`: erstatter lykta (stråle og blink står fortsatt i lyktehøyde)
 * - `top`: erstatter taket og kula på toppen
 */
export interface SeasonLook {
  tower?: string;
  paint?: () => ReactElement;
  window?: boolean;
  door?: boolean;
  lantern?: () => ReactElement;
  top?: () => ReactElement;
}

/** Tårnets kanter: venstre fra (55.5, 40) til (53, 72), høyre fra (64.5, 40) til (67, 72). */
export const TOWER_POINTS = '55.5,40 64.5,40 67,72 53,72';

/* ── Santa Lucia: hvit kjole, rødt bånd og lyskrone i stedet for tak ── */

const LuciaSash = (): ReactElement => (
  <rect className={`${classes.deco} ${classes.sash}`} x="50" y="49.5" width="20" height="3.2" />
);

const LuciaCrown = (): ReactElement => (
  <g>
    {[54.8, 57.4, 60, 62.6, 65.2].map((x, i) => (
      <g key={x}>
        <rect className={`${classes.deco} ${classes.candle}`} x={x - 0.6} y="26.5" width="1.2" height="4.3" />
        <path
          className={`${classes.decoLight} ${classes.flame} ${classes.flicker}`}
          style={{ animationDelay: `${-i * 0.23}s` }}
          d={`M${x} 26.2 q-0.9 -1.1 0 -2.6 q0.9 1.5 0 2.6 Z`}
        />
      </g>
    ))}
    <ellipse className={`${classes.deco} ${classes.wreath}`} cx="60" cy="30.8" rx="6.8" ry="1.4" />
    {[56, 60, 64].map((cx) => (
      <circle key={cx} className={`${classes.decoSolid} ${classes.berry}`} cx={cx} cy="31.5" r="0.45" />
    ))}
  </g>
);

/* ── Jul: polkagrisstriper og nisselue ── */

const CandyStripes = (): ReactElement => (
  <g>
    {[30, 36, 42, 48, 54, 60, 66].map((x) => (
      <polygon
        key={x}
        className={`${classes.deco} ${classes.candyStripe}`}
        points={`${x},73 ${x + 3},73 ${x + 15},39 ${x + 12},39`}
      />
    ))}
  </g>
);

const SantaHat = (): ReactElement => (
  <g>
    <path
      className={`${classes.deco} ${classes.hatRed}`}
      d="M55.2 30 C56 25 59 21.5 63.5 21 C66.5 21 68.2 23 68.6 26 C66.5 24.2 65 24.8 64.6 27 L64.8 30 Z"
    />
    <rect className={`${classes.deco} ${classes.hatWhite}`} x="54.3" y="29.4" width="11.4" height="2.4" rx="1.2" />
    <circle className={`${classes.deco} ${classes.hatWhite}`} cx="68.6" cy="26.6" r="1.5" />
  </g>
);

const SNOW_FAR = [
  [8, 10],
  [26, 34],
  [47, 6],
  [70, 22],
  [94, 40],
  [112, 16],
  [18, 62],
  [40, 88],
  [84, 70],
  [104, 96],
  [60, 52],
  [30, 110],
];

const SNOW_NEAR = [
  [14, 24],
  [36, 56],
  [58, 12],
  [80, 46],
  [100, 4],
  [116, 66],
  [6, 92],
  [50, 100],
  [90, 108],
  [72, 84],
];

/**
 * Hvert lag tegnes to ganger, den andre kopien én scenehøyde (120) over, og hele laget faller
 * 120 enheter per runde — så loopen er sømløs, og uten animasjon står fnuggene spredt i scenen.
 */
const SnowLayer = ({ flakes, r, className }: { flakes: number[][]; r: number; className: string }) => (
  <g className={`${classes.snow} ${className}`}>
    {[0, -120].map((offset) =>
      flakes.map(([cx, cy]) => (
        <circle key={`${offset}-${cx}`} className={classes.decoSolid} cx={cx} cy={cy + offset} r={r} />
      )),
    )}
  </g>
);

const Snowfall = (): ReactElement => (
  <g className={classes.snowfall}>
    <SnowLayer flakes={SNOW_FAR} r={0.55} className={classes.snowFar} />
    <SnowLayer flakes={SNOW_NEAR} r={0.9} className={classes.snowNear} />
  </g>
);

/* ── Påske: påskeegg-mønster og knust eggeskall som tak ── */

/** Sikksakkbånd tvers over tårnet, med tagger på over- og underkant. */
const zigzagBand = (y: number, h: number) => {
  const top = Array.from({ length: 11 }, (_, i) => `L${50 + 2 * i} ${i % 2 ? y - 1.5 : y}`).join(' ');
  const bottom = Array.from({ length: 11 }, (_, i) => `L${70 - 2 * i} ${i % 2 ? y + h - 1.5 : y + h}`).join(' ');
  return `M50 ${y} ${top} ${bottom} Z`;
};

const EggPaint = (): ReactElement => (
  <g>
    <path className={`${classes.deco} ${classes.eggBandGreen}`} d={zigzagBand(46, 3.5)} />
    {[55.5, 58.5, 61.5, 64.5].map((cx) => (
      <circle key={cx} className={`${classes.deco} ${classes.eggDot}`} cx={cx} cy="54" r="0.9" />
    ))}
    <path className={`${classes.deco} ${classes.eggBandPink}`} d={zigzagBand(59, 3.5)} />
  </g>
);

const Eggshell = (): ReactElement => (
  <path
    className={`${classes.deco} ${classes.eggshell}`}
    transform="rotate(-14 60 31)"
    d="M55.2 31 l1.2 -1.5 l1.2 1.5 l1.2 -1.5 l1.2 1.5 l1.2 -1.5 l1.2 1.5 l1.2 -1.5 l1.2 1.5 C64.8 25 62.4 21.5 60 21.5 C57.6 21.5 55.2 25 55.2 31 Z"
  />
);

const EasterEggsAndChick = (): ReactElement => (
  <g>
    <ellipse className={`${classes.deco} ${classes.eggRed}`} cx="43.5" cy="70" rx="1.7" ry="2.2" />
    <ellipse className={`${classes.deco} ${classes.eggBlue}`} cx="47.5" cy="69" rx="1.5" ry="2" />
    <g className={classes.hop}>
      <circle className={`${classes.deco} ${classes.chick}`} cx="76.5" cy="69.6" r="2.6" />
      <circle className={`${classes.deco} ${classes.chick}`} cx="74.6" cy="66.6" r="1.8" />
      <polygon className={`${classes.deco} ${classes.beak}`} points="72.9,66.2 71.5,66.8 72.9,67.3" />
      <circle className={classes.decoSolid} cx="74.2" cy="66.2" r="0.35" />
    </g>
  </g>
);

/* ── 17. mai: flaggkors på tårnet, flagg på toppen og flaggborg ── */

const FlagCross = (): ReactElement => (
  <g>
    <rect className={`${classes.deco} ${classes.flagWhite}`} x="57.8" y="38" width="4.4" height="36" />
    <rect className={`${classes.deco} ${classes.flagWhite}`} x="50" y="49.8" width="20" height="4.4" />
    <rect className={`${classes.deco} ${classes.flagBlue}`} x="58.9" y="38" width="2.2" height="36" />
    <rect className={`${classes.deco} ${classes.flagBlue}`} x="50" y="50.9" width="20" height="2.2" />
  </g>
);

const RoofWithFlag = (): ReactElement => (
  <g>
    <polygon className={`${classes.deco} ${classes.flagRed}`} points="54.5,31.5 65.5,31.5 60,25" />
    <line className={`${classes.deco} ${classes.pole}`} x1="60" y1="25.5" x2="60" y2="15.5" />
    <g className={classes.flutter}>
      <rect className={`${classes.deco} ${classes.flagRed}`} x="60.3" y="16" width="6.6" height="4.8" />
      <rect className={`${classes.deco} ${classes.flagWhite}`} x="62.1" y="16" width="1.2" height="4.8" />
      <rect className={`${classes.deco} ${classes.flagWhite}`} x="60.3" y="17.8" width="6.6" height="1.2" />
      <rect className={`${classes.deco} ${classes.flagBlue}`} x="62.4" y="16" width="0.6" height="4.8" />
      <rect className={`${classes.deco} ${classes.flagBlue}`} x="60.3" y="18.1" width="6.6" height="0.6" />
    </g>
  </g>
);

const BUNTING_COLORS = [classes.flagRed, classes.flagWhite, classes.flagBlue];

/** Flaggborg fra galleriet ned til øya på hver side, med vimpler i rødt, hvitt og blått. */
const Bunting = (): ReactElement => (
  <g>
    {[
      [53.5, 40, 37, 74],
      [66.5, 40, 83, 74],
    ].map(([x1, y1, x2, y2]) => (
      <g key={x1}>
        <line className={`${classes.deco} ${classes.buntingLine}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        {[0.18, 0.36, 0.54, 0.72].map((t, i) => {
          const x = x1 + (x2 - x1) * t;
          const y = y1 + (y2 - y1) * t;
          return (
            <polygon
              key={t}
              className={`${classes.deco} ${classes.pennant} ${BUNTING_COLORS[i % 3]}`}
              points={`${x - 1.1},${y} ${x + 1.1},${y} ${x},${y + 2.4}`}
            />
          );
        })}
      </g>
    ))}
  </g>
);

/* ── Sankthans: tårnet er et stablet bål, med flammer der lykta var ── */

const Planks = (): ReactElement => (
  <g>
    {[42, 46, 50, 54, 58, 62, 66, 70].map((y) => (
      <rect key={y} className={`${classes.deco} ${classes.plank}`} x="50" y={y} width="20" height="2" />
    ))}
  </g>
);

const BonfireTop = (): ReactElement => (
  <g>
    <g className={classes.flicker}>
      <path
        className={`${classes.decoLight} ${classes.fireOuter}`}
        d="M54 39 C52.5 34 55 31 55.5 27 C57 29 57.5 27.5 58 23 C59.5 26 60.5 24 61 19.5 C62.5 23.5 63.5 26 63 28 C64.5 27 65 25.5 65.2 24.5 C67.5 29 67.5 35 66 39 Z"
      />
      <path
        className={`${classes.decoLight} ${classes.fireMid}`}
        d="M55.8 39 C55 35 57 33 57.5 30 C58.5 31.5 59.5 30.5 60 27.5 C61.5 30.5 62.5 31.5 62.5 33 C63.5 32.5 64 31.5 64.2 31 C65.2 33.5 65 36.5 64.2 39 Z"
      />
      <path
        className={`${classes.decoLight} ${classes.fireInner}`}
        d="M58 39 C57.6 36.5 58.8 35 59.4 33.5 C60 34.8 60.6 34 61 33 C62 34.8 62.2 37 61.6 39 Z"
      />
    </g>
    {[
      [58, 19, 0],
      [62.5, 17, -0.6],
      [60.2, 14.5, -1.2],
    ].map(([cx, cy, delay]) => (
      <circle
        key={cx}
        className={`${classes.decoLight} ${classes.spark}`}
        style={{ animationDelay: `${delay}s` }}
        cx={cx}
        cy={cy}
        r="0.45"
      />
    ))}
  </g>
);

/* ── Halloween: gresskartårn med utskåret ansikt og heksehatt ── */

const PumpkinFace = (): ReactElement => (
  <g>
    <path className={classes.rib} d="M58 40.2 Q56.2 56 56.8 71.8" />
    <path className={classes.rib} d="M62 40.2 Q63.8 56 63.2 71.8" />
    <g className={classes.candleGlow}>
      <polygon className={`${classes.decoLight} ${classes.face}`} points="56.6,51.2 59.2,51.2 57.9,48.4" />
      <polygon className={`${classes.decoLight} ${classes.face}`} points="60.8,51.2 63.4,51.2 62.1,48.4" />
      <polygon className={`${classes.decoLight} ${classes.face}`} points="59.3,54.6 60.7,54.6 60,53.2" />
      <path
        className={`${classes.decoLight} ${classes.face}`}
        d="M55.4 57 Q60 59.2 64.6 57 L63.8 60.6 L62.5 59.3 L61.2 61.2 L60 59.7 L58.8 61.2 L57.5 59.3 L56.2 60.6 Z"
      />
    </g>
  </g>
);

const WitchHat = (): ReactElement => (
  <g>
    <path
      className={`${classes.deco} ${classes.witchHat}`}
      d="M56.3 30.6 L59.4 23.5 C60.4 21.2 62.6 20 64.8 21.2 C62.8 21.6 61.8 22.6 61.6 24.2 L63.7 30.6 Z"
    />
    <polygon className={`${classes.deco} ${classes.hatBand}`} points="56.65,29.8 63.44,29.8 62.98,28.4 57.26,28.4" />
    <ellipse className={`${classes.deco} ${classes.witchHat}`} cx="60" cy="30.9" rx="7.5" ry="1.2" />
  </g>
);

const BAT_PATH =
  'M0 -0.6 L0.5 -1.3 L0.7 -0.4 C1.6 -1.6 3 -1.8 4.2 -1.2 C3.6 -0.8 3.4 0 3.6 0.6 C2.9 0.2 2.2 0.4 1.9 1 ' +
  'C1.4 0.6 0.8 0.8 0 1.6 C-0.8 0.8 -1.4 0.6 -1.9 1 C-2.2 0.4 -2.9 0.2 -3.6 0.6 C-3.4 0 -3.6 -0.8 -4.2 -1.2 ' +
  'C-3 -1.8 -1.6 -1.6 -0.7 -0.4 L-0.5 -1.3 Z';

/**
 * Flaggermusene flyr som skyene: fra 40 til venstre for utgangspunktet til 130 til høyre. Uten
 * animasjon blir de stående i utgangspunktet, som derfor ligger inne i scenen.
 */
const Bats = (): ReactElement => (
  <>
    {[
      { x: 24, y: 16, delay: 0 },
      { x: 12, y: 30, delay: -5 },
    ].map(({ x, y, delay }) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <g className={classes.batFly} style={{ animationDelay: `${delay}s` }}>
          <path className={`${classes.decoSolid} ${classes.bat} ${classes.batFlap}`} d={BAT_PATH} />
        </g>
      </g>
    ))}
  </>
);

/** Bålet har ingen lykt og derfor heller ikke noe tak. */
const NoRoof = (): ReactElement => <></>;

/**
 * Julestjerna på himmelen, der sola og månen står. CSS bestemmer når den vises: i outline erstatter
 * den både sol og måne, i den fargelagte scenen bare månen (sola får stå om dagen).
 */
const SkyStar = (): ReactElement => (
  <polygon
    className={classes.skyStar}
    points="92,13 93.7,17.65 98.66,17.84 94.76,20.9 96.11,25.66 92,22.9 87.89,25.66 89.24,20.9 85.34,17.84 90.3,17.65"
  />
);

const LOOKS: Record<KyvSpinnerSeason, SeasonLook> = {
  lucia: { tower: classes.towerWhite, paint: LuciaSash, top: LuciaCrown },
  christmas: { tower: classes.towerWhite, paint: CandyStripes, top: SantaHat },
  easter: { tower: classes.towerEgg, paint: EggPaint, window: false, top: Eggshell },
  'constitution-day': { tower: classes.towerRed, paint: FlagCross, window: false, top: RoofWithFlag },
  midsummer: { tower: classes.towerWood, paint: Planks, window: false, door: false, lantern: BonfireTop, top: NoRoof },
  halloween: { tower: classes.towerPumpkin, paint: PumpkinFace, window: false, door: false, top: WitchHat },
};

export const seasonLook = (season?: KyvSpinnerSeason): SeasonLook => (season ? LOOKS[season] : {});

/** Det som hører høytiden til rundt fyret — snø, egg, flaggborg og flaggermus. */
const ART: Record<KyvSpinnerSeason, Partial<Record<SeasonSlot, () => ReactElement>>> = {
  lucia: { sky: SkyStar },
  christmas: { sky: SkyStar, front: Snowfall },
  easter: { ground: EasterEggsAndChick },
  'constitution-day': { ground: Bunting },
  midsummer: {},
  halloween: { sky: Bats },
};

/** Høytidspynten for ett lag av scenen. Fyll og strek styres av variantens CSS. */
export const SeasonArt = ({ season, slot }: { season?: KyvSpinnerSeason; slot: SeasonSlot }): ReactElement | null => {
  const Art = season ? ART[season][slot] : undefined;
  return Art ? <Art /> : null;
};

/** CSS-klassen som setter høytidens justeringer av selve scenen (f.eks. snø på øya). */
export const seasonClassName = (season?: KyvSpinnerSeason): string => {
  switch (season) {
    case 'lucia':
      return classes.starSky;
    case 'christmas':
      return `${classes.christmas} ${classes.starSky}`;
    case 'halloween':
      return classes.halloween;
    default:
      return '';
  }
};
