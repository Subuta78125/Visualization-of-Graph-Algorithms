/**
 * 箱の並びで表示するコンポーネント
 */
type Props = {
  label: string; // 「キュー Q」など
  items: number[]; // 中身
  highlightLast: boolean; // 最後の要素を「今入った」として強調するか
};

/** キューやスタックの中身を箱の並びで表示する */
export function ContainerView({ label, items, highlightLast }: Props) {
  return (
    <div className="container-view">
      <span className="container-label">{label}</span>
      <div className="boxes">
        {items.length === 0 && <span className="empty">（空）</span>}
        {items.map((v, i) => (
          <span key={i} className={highlightLast && i === items.length - 1 ? 'box new' : 'box'}>
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}
