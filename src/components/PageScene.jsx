const SKY = "#F4EEDC", SUN = "#F2D58A";
const wave = (y) => `M0 ${y} q37.5 -26 75 0 t75 0 t75 0 t75 0 V260 H0Z`;
// Four warm, flat-colour story illustrations tinted by the book's cover colour.
export default function PageScene({ book, i }) {
  const c = book.bg;
  return (
    <svg viewBox="0 0 300 260" role="img" aria-label={`Illustration ${i + 1} from ${book.title}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="300" height="260" fill={SKY} />
      {i === 0 && <><circle cx="210" cy="90" r="42" fill={SUN} /><path d="M0 200 Q80 130 160 190 T300 170 V260 H0Z" fill={c} opacity=".55" /><path d="M0 225 Q100 170 200 225 T300 210 V260 H0Z" fill={c} /></>}
      {i === 1 && <><path d="M90 260 V120 a60 60 0 0 1 120 0 V260Z" fill={c} /><path d="M125 260 V135 a25 25 0 0 1 50 0 V260Z" fill={SUN} />{[[40, 60, 10], [250, 80, 14], [60, 150, 7], [262, 170, 9]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={c} opacity=".5" />)}</>}
      {i === 2 && <><circle cx="80" cy="70" r="30" fill={SUN} /><path d={wave(150)} fill={c} opacity=".4" /><path d={wave(186)} fill={c} opacity=".7" /><path d={wave(222)} fill={c} /></>}
      {i === 3 && <><path d="M0 220 Q100 190 200 220 T300 210 V260 H0Z" fill={c} opacity=".6" />
        {[[150, 210, 34, 12, "#3A3833"], [150, 192, 24, 10, "#57534A"], [125, 150, 34, 22, "#8FA58A"], [172, 146, 32, 21, "#C9D3B8"], [150, 118, 28, 20, SUN]].map(([x, y, rx, ry, f]) => <ellipse key={y + x} cx={x} cy={y} rx={rx} ry={ry} fill={f} />)}</>}
    </svg>
  );
}
