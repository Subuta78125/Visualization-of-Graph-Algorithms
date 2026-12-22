/**
 * ダイクストラの結果表示コンポーネント
 */
import { graph2 } from '../graph/sampleGraphs.ts';
import { layout2 } from '../graph/layouts.ts';
import { dijkstra, getPath } from '../algorithms/dijkstra.ts';
import { formatDijkstraStep, formatDist } from '../algorithms/format.ts';
import { pathToEdges, prevTreeEdges } from '../visualization/edges.ts';
import { GraphView } from './GraphView.tsx';
import { DistTable } from './DistTable.tsx';

type Props = {
  start: number;
  goal: number;
};

/** ダイクストラ法の結果表示（最短経路の図 + dist の表 + 実行ログ） */
export function DijkstraSection({ start, goal }: Props) {
  const { steps, dist, prev } = dijkstra(graph2, start);
  const path = getPath(prev, start, goal);
  const visited = steps[steps.length - 1].visited;

  const lines = [
    ...steps.map(formatDijkstraStep),
    '',
    '--- 最短距離 dist[] ---',
    ...dist.map((d, i) => `v${i}: ${formatDist(d)}`),
    '',
    `--- v${start} → v${goal} の最短経路 ---`,
    path.length > 0 ? path.join(' → ') : '到達できません',
    `最短距離 = ${formatDist(dist[goal])}`,
  ];

  return (
    <div className="panels">
      <section className="panel">
        <h2>最短経路</h2>
        <p className="note">
          赤い矢印：v{start} → v{goal} の最短経路 / 青い矢印：最短経路木（prev） / 頂点の中の数字：dist
        </p>
        <GraphView
          graph={graph2}
          positions={layout2}
          weighted
          treeEdges={prevTreeEdges(prev)}
          pathEdges={pathToEdges(path)}
          visited={visited}
          badges={dist.map(formatDist)}
        />
        <p>
          最短経路：<strong>{path.length > 0 ? path.join(' → ') : '到達できません'}</strong>（最短距離 ={' '}
          {formatDist(dist[goal])}）
        </p>
      </section>

      <section className="panel">
        <h2>dist 配列の変化</h2>
        <p className="note">
          <span className="legend changed">更新</span>
          <span className="legend confirmed-now">確定</span>
          <span className="legend confirmed">確定済み</span>
        </p>
        <DistTable steps={steps} />
      </section>

      <section className="panel wide">
        <h2>実行ログ</h2>
        <pre className="log">{lines.join('\n')}</pre>
      </section>
    </div>
  );
}