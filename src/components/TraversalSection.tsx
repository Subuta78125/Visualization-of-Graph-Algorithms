/**
 * ログと木の表示コンポーネント
 */
import { graph1 } from '../graph/sampleGraphs.ts';
import { layout1 } from '../graph/layouts.ts';
import { bfs } from '../algorithms/bfs.ts';
import { dfs } from '../algorithms/dfs.ts';
import { formatBfsStep, formatDfsStep } from '../algorithms/format.ts';
import { bfsTreeEdges, dfsTreeEdges } from '../visualization/edges.ts';
import { GraphView } from './GraphView.tsx';

type Props = {
  algorithm: 'bfs' | 'dfs';
  start: number;
};

/** BFS か DFS を実行して、図に必要なものとログをまとめて返す */
function run(algorithm: 'bfs' | 'dfs', start: number) {
  if (algorithm === 'bfs') {
    const steps = bfs(graph1, start);
    return {
      lines: steps.map(formatBfsStep),
      order: steps[steps.length - 1].order,
      treeEdges: bfsTreeEdges(steps),
    };
  }
  const steps = dfs(graph1, start);
  return {
    lines: steps.map(formatDfsStep),
    order: steps[steps.length - 1].order,
    treeEdges: dfsTreeEdges(steps),
  };
}

/** BFS / DFS の結果表示（探索木の図 + 実行ログ） */
export function TraversalSection({ algorithm, start }: Props) {
  const { lines, order, treeEdges } = run(algorithm, start);
  const name = algorithm.toUpperCase(); // 'BFS' または 'DFS'

  const n = graph1.length;
  const visited = Array.from({ length: n }, (_, v) => order.includes(v));
  // 訪問した順番（1 始まり）をバッジに出す
  const badges = Array.from({ length: n }, (_, v) => {
    const k = order.indexOf(v);
    return k === -1 ? null : String(k + 1);
  });

  return (
    <div className="panels">
      <section className="panel">
        <h2>{name} の探索木</h2>
        <p className="note">青い矢印：たどった辺 / 頂点の中の数字：訪問した順番</p>
        <GraphView graph={graph1} positions={layout1} treeEdges={treeEdges} visited={visited} badges={badges} />
        <p>
          訪問順序：<strong>{order.join(' → ')}</strong>
        </p>
      </section>

      <section className="panel">
        <h2>実行ログ</h2>
        <pre className="log">{[...lines, '', `--- ${name} 訪問順序 ---`, order.join(' ')].join('\n')}</pre>
      </section>
    </div>
  );
}