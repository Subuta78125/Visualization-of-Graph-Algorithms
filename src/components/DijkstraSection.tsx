/**
 * ダイクストラの結果表示
 */
import { useMemo } from 'react';
import { graph2 } from '../graph/sampleGraphs.ts';
import { layout2 } from '../graph/layouts.ts';
import { dijkstra, getPath } from '../algorithms/dijkstra.ts';
import { formatDijkstraStep, formatDist } from '../algorithms/format.ts';
import { pathToEdges, prevTreeEdges } from '../visualization/edges.ts';
import { usePlayer } from '../hooks/usePlayer.ts';
import { GraphView } from './GraphView.tsx';
import { DistTable } from './DistTable.tsx';
import { PlayerControls } from './PlayerControls.tsx';
import { LogView } from './LogView.tsx';

type Props = {
  start: number;
  goal: number;
};

// アニメーションする図 + dist の表 + 実行ログ
export function DijkstraSection({ start, goal }: Props) {
  // start が変わったときだけ計算し直す
  const { steps, dist, prev } = useMemo(() => dijkstra(graph2, start), [start]);
  const player = usePlayer(steps.length);
  const step = steps[player.index]; // 今表示するステップ
  const isLast = player.index === player.last;

  const path = getPath(prev, start, goal);
  const lines = steps.map(formatDijkstraStep);
  const footer = [
    '--- 最短距離 dist[] ---',
    ...dist.map((d, i) => `v${i}: ${formatDist(d)}`),
    '',
    `--- v${start} → v${goal} の最短経路 ---`,
    path.length > 0 ? path.join(' → ') : '到達できません',
    `最短距離 = ${formatDist(dist[goal])}`,
  ];

  // dist が決まっているが、まだ確定していない頂点（暫定）
  const frontier = step.dist.map((d, v) => d !== Infinity && !step.visited[v]);
  // 更新ステップなら、更新に使った辺（from → vertex）を強調する
  const activeEdge = step.type === 'update' ? { from: step.from, to: step.vertex } : undefined;
  const current = step.type === 'init' ? undefined : step.vertex;

  return (
    <div className="panels">
      <section className="panel wide">
        <PlayerControls player={player} />
        <p className="step-text">{lines[player.index].trim()}</p>
      </section>

      <section className="panel">
        <h2>最短経路</h2>
        <p className="note">
          <span className="legend current-v">操作中</span>
          <span className="legend frontier-v">暫定</span>
          <span className="legend visited-v">確定</span>
          頂点の中の数字：dist / 青い矢印：prev / 赤い矢印：最短経路
        </p>
        <GraphView
          graph={graph2}
          positions={layout2}
          weighted
          treeEdges={prevTreeEdges(step.prev)}
          pathEdges={isLast ? pathToEdges(path) : []}
          visited={step.visited}
          frontier={frontier}
          badges={step.dist.map(formatDist)}
          current={current}
          activeEdge={activeEdge}
        />
        <p>
          {isLast ? (
            <>
              最短経路：<strong>{path.length > 0 ? path.join(' → ') : '到達できません'}</strong>（最短距離 ={' '}
              {formatDist(dist[goal])}）
            </>
          ) : (
            `探索中…（最後まで進めると v${start} → v${goal} の最短経路が赤く表示されます）`
          )}
        </p>
      </section>

      <section className="panel">
        <h2>dist 配列の変化</h2>
        <p className="note">
          <span className="legend changed">更新</span>
          <span className="legend confirmed-now">確定</span>
          <span className="legend confirmed">確定済み</span>
        </p>
        <DistTable steps={steps} current={player.index} />
      </section>

      <section className="panel wide">
        <h2>実行ログ</h2>
        <LogView lines={lines} current={player.index} footer={isLast ? footer : undefined} />
      </section>
    </div>
  );
}
