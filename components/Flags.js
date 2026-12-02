/* Drapeaux en SVG : les emoji drapeaux ne s'affichent pas sous Windows. */
export function FlagFR(props) {
  return (
    <svg viewBox="0 0 3 2" width="20" height="14" preserveAspectRatio="none" aria-hidden {...props}>
      <rect width="1" height="2" fill="#0055A4" />
      <rect x="1" width="1" height="2" fill="#FFFFFF" />
      <rect x="2" width="1" height="2" fill="#EF4135" />
    </svg>
  );
}

export function FlagUS(props) {
  const stripes = Array.from({ length: 7 }, (_, i) => (
    <rect key={i} y={(i * 2 * 10) / 13} width="19" height={10 / 13} fill="#B22234" />
  ));
  const stars = [];
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 6; c++)
      if ((r + c) % 2 === 0) stars.push(<circle key={`${r}-${c}`} cx={0.75 + c * 1.22} cy={0.65 + r * 1.03} r="0.3" fill="#FFFFFF" />);
  return (
    <svg viewBox="0 0 19 10" width="20" height="14" preserveAspectRatio="none" aria-hidden {...props}>
      <rect width="19" height="10" fill="#FFFFFF" />
      {stripes}
      <rect width="7.6" height={(7 * 10) / 13} fill="#3C3B6E" />
      {stars}
    </svg>
  );
}

const FLAGS = { fr: FlagFR, us: FlagUS };

export default function Flag({ code, ...props }) {
  const F = FLAGS[code];
  return F ? <F {...props} /> : null;
}
