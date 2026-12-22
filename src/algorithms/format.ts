/**
 * 3つのグラフアルゴリズムのフォーマット
 */
import type { BfsStep } from "./bfs";
import type { DfsStep } from "./dfs";
import type { DijkstraStep } from "./dijkstra";

// [1, 2, 3]の形の文字列にする
const formatList = (xs: number[]): string => `[${xs.join(',')}]`;

// 距離を表示用の文字列に変更(Infinityは∞)
export const formatDist = (d: number): string => (d === Infinity ? '∞' : String(d));

// BFSのフォーマット
export function formatBfsStep(s: BfsStep): string {
    if (s.type === 'enqueue') {
        return `enqueue ${s.vertex} Q=${formatList(s.queue)}`; 
    }
    return `dequeue ${s.vertex} Q=${formatList(s.queue)} .visited=${s.order.join(' ')}`;
}

// DFSのフォーマット
export function formatDfsStep(s: DfsStep): string {
  if (s.type === 'push') {
    return `push ${s.vertex}  S=${formatList(s.stack)}  visited = ${s.order.join(' ')}`;
  }
  return `pop  ${s.vertex}  S=${formatList(s.stack)}  (行き止まりなので戻る)`;
}

// ダイクストラ法のフォーマット
export function formatDijkstraStep(s: DijkstraStep): string {
  const distText = `dist=[${s.dist.map(formatDist).join(',')}]`;
  switch (s.type) {
    case 'init':
      return `init  ${distText}`;
    case 'confirm': {
      const confirmed = s.visited.flatMap((v, i) => (v ? [i] : []));
      return `confirm v${s.vertex} (dist=${formatDist(s.dist[s.vertex])})  visited={${confirmed.join(',')}}`;
    }
    case 'update':
      return `  update v${s.vertex}: ${formatDist(s.oldDist)} → ${formatDist(s.dist[s.vertex])} (v${s.from} 経由)  ${distText}`;
  }
}