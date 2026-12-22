/**
 * ログのビューを動的に動かすコンポーネント
 */
import { useEffect, useRef } from 'react';

type Props = {
  lines: string[]; // 1 ステップ 1 行のログ
  current: number; // 今のステップの番号（この行を強調する）
  footer?: string[]; // 最後に出す結果（渡されたときだけ表示）
};

/** 実行ログ。今のステップの行を強調し、その行が見えるように自動でスクロールする */
export function LogView({ lines, current, footer }: Props) {
  const boxRef = useRef<HTMLDivElement>(null); // ログの枠の DOM 要素

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const line = box.children[current] as HTMLElement | undefined;
    if (line) {
      // 今の行が枠の真ん中あたりに来るようにスクロールする
      box.scrollTop = line.offsetTop - box.clientHeight / 2;
    }
  }, [current]);

  return (
    <div className="log" ref={boxRef}>
      {lines.map((line, i) => {
        let className = 'log-line';
        if (i === current) className += ' current';
        else if (i > current) className += ' future';
        return (
          <div key={i} className={className}>
            {line}
          </div>
        );
      })}
      {footer && (
        <div className="log-footer">{['', ...footer].join('\n')}</div>
      )}
    </div>
  );
}
