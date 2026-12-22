/**
 * 表示画面
 */
import { useState } from 'react';
import { graph1, graph2 } from './graph/sampleGraphs.ts';
import { bfs } from './algorithms/bfs.ts';
import { dfs } from './algorithms/dfs.ts';
import { dijkstra, getPath } from './algorithms/dijkstra.ts';
import { formatBfsStep, formatDfsStep, formatDijkstraStep, formatDist } from './algorithms/format.ts';
import './App.css';

type Algorithm = 'bfs' | 'dfs' | 'dijkstra';

// 選んだアルゴリズムを実行し、表示するログの行を作る
function buildLog(algorithm: Algorithm, start: number, goal: number): string[] {
  if (algorithm === 'bfs') {
    const steps = bfs(graph1, start);
    const order = steps[steps.length - 1].order;
    return [...steps.map(formatBfsStep), '', '--- BFS 訪問順序 ---', order.join(' ')];
  }

  if (algorithm === 'dfs') {
    const steps = dfs(graph1, start);
    const order = steps[steps.length - 1].order;
    return [...steps.map(formatDfsStep), '', '--- DFS 訪問順序 ---', order.join(' ')];
  }

  const { steps, dist, prev } = dijkstra(graph2, start);
  const path = getPath(prev, start, goal);
  return [
    ...steps.map(formatDijkstraStep),
    '',
    '--- 最短距離 dist[] ---',
    ...dist.map((d, i) => `v${i}: ${formatDist(d)}`),
    '',
    `--- v${start} → v${goal} の最短経路 ---`,
    path.length > 0 ? path.join(' → ') : '到達できません',
    `最短距離 = ${formatDist(dist[goal])}`,
  ];
}

function App() {
  const [algorithm, setAlgorithm] = useState<Algorithm>('bfs');
  const [start, setStart] = useState(0);
  const [goal, setGoal] = useState(5);

  const graph = algorithm === 'dijkstra' ? graph2 : graph1;
  const n = graph.length;
  // グラフを切り替えたとき頂点番号が範囲外にならないようにする
  const safeStart = Math.min(start, n - 1);
  const safeGoal = Math.min(goal, n - 1);
  const vertices = Array.from({ length: n }, (_, i) => i); // [0, 1, ..., n-1]

  const lines = buildLog(algorithm, safeStart, safeGoal);

  return (
    <main className="app">
      <h1>グラフ探索アルゴリズムの可視化（Step 1：CUI）</h1>

      <div className="controls">
        <label>
          アルゴリズム
          <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value as Algorithm)}>
            <option value="bfs">幅優先探索（BFS）</option>
            <option value="dfs">深さ優先探索（DFS）</option>
            <option value="dijkstra">ダイクストラ法</option>
          </select>
        </label>

        <label>
          {algorithm === 'dijkstra' ? '始点 start' : '探索開始頂点'}
          <select value={safeStart} onChange={(e) => setStart(Number(e.target.value))}>
            {vertices.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>

        {algorithm === 'dijkstra' && (
          <label>
            終点 goal
            <select value={safeGoal} onChange={(e) => setGoal(Number(e.target.value))}>
              {vertices.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <pre className="log">{lines.join('\n')}</pre>
    </main>
  );
}

export default App;