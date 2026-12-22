/**
 * ダイクストラ法の実装
 */
import type { AdjacencyMatrix } from "../graph/types.ts";

// 各ステップで記録する配列のスナップショット
type Snapshot = {
    dist: number[]; // startからの暫定最短距離
    prev: number[]; // 最短経路で1つ前の頂点
    visited: boolean[]; // 距離が確定したか
}

// ダイクストラ法の1ステップ分の記録
export type DijkstraStep =
    | ({type: 'init'} & Snapshot)
    | ({type: 'confirm'; vertex: number} & Snapshot)
    | ({type: 'update'; vertex: number; from: number; oldDist: number} & Snapshot);

// リザルト
export type DijkstraResult = {
    steps: DijkstraStep[];
    dist: number[];
    prev: number[];
}

// ダイクストラ法
export function dijkstra(graph: AdjacencyMatrix, start: number): DijkstraResult {
    const n = graph.length; // グラフの長さ
    const dist: number[] = new Array(n).fill(Infinity); // 最短距離(初期値∞)
    const prev: number[] = new Array(n).fill(-1);
    const visited: boolean[] = new Array(n).fill(false); // 探索済みか
    const steps: DijkstraStep[] = [];

    // 数値の設定用関数
    const snapshot = (): Snapshot => ({dist: [...dist], prev: [...prev], visited: [...visited] });

    // 初期設定
    dist[start] = 0;
    steps.push({type:'init', ...snapshot()});

    // ダイクストラ法のアルゴリズム
    for (let k = 0; k < n; k++) {
        // 未確定の頂点の中でdistが最小の頂点uを選ぶ
        let u = -1;
        for(let i = 0; i < n; i++) {
            if (!visited[i] && (u === -1 || dist[i] < dist[u])) {
                u = i;
            }
        }

        // 残りが到達できない頂点だけなら終了
        if (u === -1 || dist[u] === Infinity) break;

        visited[u] = true;
        steps.push({type:'confirm', vertex: u, ...snapshot()});

        // uを経由した方が近くなる隣接頂点のdistを更新
        for(let w = 0; w < n; w++) {
            if (graph[u][w] !== 0 && !visited[w] && dist[u] + graph[u][w] < dist[w]) {
                const oldDist = dist[w];
                dist[w] = dist[u] + graph[u][w];
                prev[w] = u;
                steps.push({type: 'update', vertex: w, from: u, oldDist, ...snapshot() });
            }
        }
    }

    return {steps, dist, prev};
}

// prevをゴールから逆にたどって経路を作る
export function getPath(prev: number[], start: number, goal: number): number[] {
    const path: number[] = [];
    for (let v = goal; v !== -1; v = prev[v]) {
        path.unshift(v); // 先頭に追加
    }
    return path[0] === start ? path : [];
}