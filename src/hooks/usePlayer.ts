/**
 * ステップの再生を管理するカスタムフック
 * stepCount 個のステップを、0 番目から順に一定の間隔で進める。
 */
import { useEffect, useState } from 'react';

export function usePlayer(stepCount: number) {
  const last = stepCount - 1; // 最後のステップの番号
  const [index, setIndex] = useState(0); // 今表示しているステップの番号
  const [playing, setPlaying] = useState(false); // 再生中か
  const [delay, setDelay] = useState(700); // 1 ステップ進むまでの時間（ミリ秒）

  // 再生中は delay ミリ秒ごとに 1 ステップ進める
  useEffect(() => {
    if (!playing || index >= last) return;
    const timer = setTimeout(() => {
      const next = index + 1;
      setIndex(next);
      if (next >= last) setPlaying(false); // 最後まで来たら止める
    }, delay);
    // 一時停止したときや index が変わったときに、前のタイマーを取り消す
    return () => clearTimeout(timer);
  }, [playing, index, last, delay]);

  /** 再生する（最後まで行っていたら最初から） */
  const play = () => {
    if (index >= last) setIndex(0);
    setPlaying(true);
  };

  /** 一時停止する */
  const pause = () => setPlaying(false);

  /** 指定したステップへ移動する（移動したら一時停止） */
  const seek = (i: number) => {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(i, last))); // 0〜last の範囲に収める
  };

  return {
    index,
    last,
    playing,
    delay,
    setDelay,
    play,
    pause,
    seek,
    prev: () => seek(index - 1),
    next: () => seek(index + 1),
    first: () => seek(0),
    end: () => seek(last),
  };
}

/** usePlayer が返すオブジェクトの型 */
export type Player = ReturnType<typeof usePlayer>;
