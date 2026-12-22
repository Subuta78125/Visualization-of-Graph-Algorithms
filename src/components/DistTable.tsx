/**
 * ダイクストラ法の距離の変化表
 */
import type { DijkstraStep } from "../algorithms/dijkstra";
import { formatDist } from "../algorithms/format.ts";

// そのステップで何をしたかを短い文にする
function describe(s: DijkstraStep): string {
  switch (s.type) {
    case "init":
      return "初期化";
    case "confirm":
      return `v${s.vertex}を確定`;
    case "update":
      return `v${s.vertex}を更新 (v${s.from}経由)`;
  }
}

type Props = {
  steps: DijkstraStep[];
  current: number; // 今のステップの番号(ここまでの行を表示する)
};

// dist配列の変化を1ステップ1行の表にする
export function DistTable({ steps, current }: Props) {
  const n = steps[0].dist.length;
  const vertices = Array.from({ length: n }, (_, i) => i);

  return (
    <table className="dist-table">
      <thead>
        <tr>
          <th>#</th>
          <th>操作</th>
          {vertices.map((v) => (
            <th key={v}>v{v}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {steps.slice(0, current + 1).map((s, i) => (
          <tr key={i} className={i === current ? "current-row" : ""}>
            <td>{i}</td>
            <td className="op">{describe(s)}</td>
            {s.dist.map((d, v) => {
              // セルの色分け：今更新された / 今確定した / 確定済み
              let className = "";
              if (s.type === "update" && s.vertex === v) className = "changed";
              else if (s.type === "confirm" && s.vertex === v)
                className = "confirmed-now";
              else if (s.visited[v]) className = "confirmed";

              return (
                <td key={v} className={className}>
                  {formatDist(d)}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
