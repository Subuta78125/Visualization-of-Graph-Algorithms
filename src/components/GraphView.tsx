/**
 * グラフを描画するコンポーネント
 */
import type { AdjacencyMatrix, Edge, Point } from "../graph/types";

// グラフ描画用型定義
type Props = {
  graph: AdjacencyMatrix;
  positions: Point[]; // 各頂点の位置
  weighted?: boolean; // trueなら辺の重みを表示
  treeEdges?: Edge[]; // 探索木の辺
  pathEdges?: Edge[]; // 最短経路の辺
  visited?: boolean[]; // 訪問済み・確定済み頂点
  badges?: (string | null)[]; // 頂点の中、名前の下に出す数字
  frontier?: boolean[]; // キュー・スタックに入っている / distが暫定の頂点(黄色)
  current?: number; // 今のステップで操作した頂点(光らせる)
  activeEdge?: Edge; // 今のステップで調べた辺(オレンジの矢印)
};

const R = 22; // 頂点の円の半径

// edgesの中からaとbを結ぶ辺を探す
function findEdge(edges: Edge[], a: number, b: number): Edge | undefined {
  return edges.find(
    (e) => (e.from === a && e.to === b) || (e.from === b && e.to === a),
  );
}

// 円と重ならないように、線の両端を半径の分だけ縮める
function shorten(p: Point, q: Point, r: number) {
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  return {
    x1: p.x + ux * r,
    y1: p.y + uy * r,
    x2: q.x - ux * r,
    y2: q.y - uy * r,
  };
}

// グラフをSVGで描く
export function GraphView({
  graph,
  positions,
  weighted = false,
  treeEdges = [],
  pathEdges = [],
  visited = [],
  badges = [],
  frontier = [],
  current,
  activeEdge,
}: Props) {
  const n = graph.length;

  // 無効グラフなのでi < jの組だけを辺として集める
  const edges: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (graph[i][j] !== 0) edges.push([i, j]);
    }
  }

  // 頂点の状態に合わせてCSSのクラス名を決める
  const vertexClass = (v: number): string => {
    let className = "vertex";
    if (frontier[v]) className += " frontier";
    else if (visited[v]) className += " visited";
    if (current === v) className += " current";
    return className;
  };

  return (
    <svg className="graph-view" viewBox="0 0 480 300">
      {/* 矢印の先端の形を定義しておく */}
      <defs>
        <marker
          id="arrow-tree"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerUnits="userSpaceOnUse"
          markerWidth="12"
          markerHeight="12"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#2563eb" />
        </marker>
        <marker
          id="arrow-path"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerUnits="userSpaceOnUse"
          markerWidth="12"
          markerHeight="12"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#dc2626" />
        </marker>
        <marker
          id="arrow-active"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerUnits="userSpaceOnUse"
          markerWidth="12"
          markerHeight="12"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#f97316" />
        </marker>
      </defs>

      {/* 辺 */}
      {edges.map(([a, b]) => {
        const onActive = activeEdge ? findEdge([activeEdge], a, b) : undefined;
        const onPath = findEdge(pathEdges, a, b);
        const onTree = findEdge(treeEdges, a, b);
        const directed = onActive ?? onPath ?? onTree; // 向きを持つ辺なら矢印を付ける
        const kind = onActive
          ? "active"
          : onPath
            ? "path"
            : onTree
              ? "tree"
              : "normal";

        const p = positions[directed ? directed.from : a];
        const q = positions[directed ? directed.to : b];
        const line = shorten(p, q, R);

        return (
          <g key={`${a}-${b}`}>
            <line
              className={`edge edge-${kind}`}
              {...line}
              markerEnd={directed ? `url(#arrow-${kind})` : undefined}
            />
            {weighted && (
              <text
                className="edge-weight"
                x={(p.x + q.x) / 2}
                y={(p.y + q.y) / 2}
                dy="0.35em"
              >
                {graph[a][b]}
              </text>
            )}
          </g>
        );
      })}

      {/* 頂点 */}
      {positions.map((p, v) => (
        <g key={v}>
          <circle className={vertexClass(v)} cx={p.x} cy={p.y} r={R} />
          {badges[v] != null ? (
            <>
              {/* 数字があるときは、名前を少し上にずらして下に数字を出す */}
              <text className="vertex-label" x={p.x} y={p.y - 6} dy="0.35em">
                v{v}
              </text>
              <text className="vertex-badge" x={p.x} y={p.y + 9} dy="0.35em">
                {badges[v]}
              </text>
            </>
          ) : (
            <text className="vertex-label" x={p.x} y={p.y} dy="0.35em">
              v{v}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
