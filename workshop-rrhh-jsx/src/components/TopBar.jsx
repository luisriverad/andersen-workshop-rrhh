import { money0 } from '../format';
import { useAnimatedNumber } from '../useAnimatedNumber';
export function TopBar({
  eyebrow,
  title,
  total
}) {
  const shown = useAnimatedNumber(total);
  return <div className="top">
      <div className="tt">
        <div className="eb">{eyebrow}</div>
        <h1>{title}</h1>
      </div>
      <div className="spacer" />
      <div className="counter">
        <div className="cl">Costo estimado de no actuar · anual</div>
        <div className={`cv ${total > 0 ? '' : 'zero'}`}>{money0(shown)}</div>
      </div>
    </div>;
}
