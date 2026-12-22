import { useMemo } from 'react';
import type { Edge } from '../graph/types.ts';
import { graph1 } from '../graph/sampleGraphs.ts';
import { layout1 } from '../graph/layouts.ts';
import { bfs } from '../algorithms/bfs.ts';
import { dfs } from '../algorithms/dfs.ts';
import { formatBfsStep, formatDfsStep } from '../algorithms/format.ts';
import { bfsTreeEdges, dfsTreeEdges } from '../visualization/edges.ts';
import { usePlayer } from '../hooks/usePlayer.ts';
import { GraphView } from './GraphView.tsx';
import { PlayerControls } from './PlayerControls.tsx';
import { ContainerView } from './ContainerView.tsx';
import { LogView } from './LogView.tsx';

type Props = {
  algorithm: 'bfs' | 'dfs';
  start: number;
};

/** BFS と DFS のステップを、画面に出すための同じ形にそろえたもの */
type Frame = {
  type: 'enqueue' | 'dequeue' | 'push' | 'pop';
  vertex: number; // 操作した頂点
  container: number[]; // キュー（BFS）またはスタック（DFS）の中身
  order: number[]; // その時点までの訪問順序
  treeEdges: Edge[]; // その時点までの探索木の辺
};

/** BFS か DFS を実行して、ログの行とフレームの配列を返す */
function run(algorithm: 'bfs' | 'dfs', start: number) {
  if (algorithm === 'bfs') {
    const steps = bfs(graph1, start);
    return {
      lines: steps.map(formatBfsStep),
      frames: steps.map(
        (s, i): Frame => ({
          type: s.type,
          vertex: s.vertex,
          container: s.queue,
          order: s.order,
          treeEdges: bfsTreeEdges(steps.slice(0, i + 1)), // i 番目までのステップから求める
        }),
      ),
    };
  }
  const steps = dfs(graph1, start);
  return {
    lines: steps.map(formatDfsStep),
    frames: steps.map(
      (s, i): Frame => ({
        type: s.type,
        vertex: s.vertex,
        container: s.stack,
        order: s.order,
        treeEdges: dfsTreeEdges(steps.slice(0, i + 1)),
      }),
    ),
  };
}

/** BFS / DFS の結果表示（アニメーションする探索木の図 + キュー/スタック + 実行ログ） */
export function TraversalSection({ algorithm, start }: Props) {
  // algorithm と start が変わったときだけ計算し直す（再生中の再描画では使い回す）
  const { lines, frames } = useMemo(() => run(algorithm, start), [algorithm, start]);
  const player = usePlayer(frames.length);
  const frame = frames[player.index]; // 今表示するステップ
  const isLast = player.index === player.last;

  const name = algorithm.toUpperCase(); // 'BFS' または 'DFS'
  const isBfs = algorithm === 'bfs';
  const added = frame.type === 'enqueue' || frame.type === 'push'; // 頂点を入れたステップか

  const n = graph1.length;
  const visited = Array.from({ length: n }, (_, v) => frame.order.includes(v));
  const frontier = Array.from({ length: n }, (_, v) => frame.container.includes(v));
  const badges = Array.from({ length: n }, (_, v) => {
    const k = frame.order.indexOf(v);
    return k === -1 ? null : String(k + 1);
  });
  // 頂点を入れたステップなら、そのときたどった辺（探索木の最後の辺）を強調する
  const lastEdge = frame.treeEdges[frame.treeEdges.length - 1];
  const activeEdge = added && lastEdge?.to === frame.vertex ? lastEdge : undefined;

  return (
    <div className="panels">
      <section className="panel wide">
        <PlayerControls player={player} />
        <p className="step-text">{lines[player.index]}</p>
      </section>

      <section className="panel">
        <h2>{name} の探索木</h2>
        <p className="note">
          <span className="legend current-v">操作中</span>
          <span className="legend frontier-v">{isBfs ? 'キューの中' : 'スタックの中'}</span>
          <span className="legend visited-v">訪問済み</span>
          頂点の中の数字：訪問した順番
        </p>
        <GraphView
          graph={graph1}
          positions={layout1}
          treeEdges={frame.treeEdges}
          visited={visited}
          frontier={frontier}
          badges={badges}
          current={frame.vertex}
          activeEdge={activeEdge}
        />
        <ContainerView
          label={isBfs ? 'キュー Q（左が先頭）' : 'スタック S（右が一番上）'}
          items={frame.container}
          highlightLast={added}
        />
        <p>
          訪問順序：<strong>{frame.order.join(' → ')}</strong>
        </p>
      </section>

      <section className="panel">
        <h2>実行ログ</h2>
        <LogView
          lines={lines}
          current={player.index}
          footer={isLast ? [`--- ${name} 訪問順序 ---`, frame.order.join(' ')] : undefined}
        />
      </section>
    </div>
  );
}
