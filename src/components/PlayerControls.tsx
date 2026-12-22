/**
 * アニメーションをコントロールする部品
 */
import type { Player } from '../hooks/usePlayer.ts';

/** 再生・一時停止・ステップ実行のボタン */
export function PlayerControls({ player }: { player: Player }) {
  const { index, last, playing, delay } = player;

  let playLabel = '▶ 再生';
  if (playing) playLabel = '⏸ 一時停止';
  else if (index === last) playLabel = '↻ もう一度';

  return (
    <div className="player">
      <button onClick={player.first} disabled={index === 0} title="最初へ">
        ⏮
      </button>
      <button onClick={player.prev} disabled={index === 0} title="1 ステップ戻る">
        ◀
      </button>
      <button className="play" onClick={playing ? player.pause : player.play}>
        {playLabel}
      </button>
      <button onClick={player.next} disabled={index === last} title="1 ステップ進む">
        ▶
      </button>
      <button onClick={player.end} disabled={index === last} title="最後へ">
        ⏭
      </button>

      {/* スライダーで好きなステップへ移動できる */}
      <input
        type="range"
        min={0}
        max={last}
        value={index}
        onChange={(e) => player.seek(Number(e.target.value))}
      />
      <span className="player-count">
        {index} / {last}
      </span>

      <label>
        速さ
        <select value={delay} onChange={(e) => player.setDelay(Number(e.target.value))}>
          <option value={1200}>ゆっくり</option>
          <option value={700}>ふつう</option>
          <option value={300}>はやい</option>
        </select>
      </label>
    </div>
  );
}
