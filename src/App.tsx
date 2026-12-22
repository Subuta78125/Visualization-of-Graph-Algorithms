/**
 * 表示画面
 */
import { useState } from 'react';
import { graph1, graph2 } from './graph/sampleGraphs.ts';
import { TraversalSection } from './components/TraversalSection.tsx';
import { DijkstraSection } from './components/DijkstraSection.tsx';
import './App.css';

type Algorithm = 'bfs' | 'dfs' | 'dijkstra';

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

  return (
    <main className="app">
      <h1>グラフ探索アルゴリズムの可視化（Step 3：アニメーション）</h1>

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

      {/* key が変わると部品が作り直され、再生位置が 0 に戻る */}
      {algorithm === 'dijkstra' ? (
        <DijkstraSection key={safeStart} start={safeStart} goal={safeGoal} />
      ) : (
        <TraversalSection key={`${algorithm}-${safeStart}`} algorithm={algorithm} start={safeStart} />
      )}
    </main>
  );
}

export default App;