/**
 * 幅優先探索の実装
 */
import type { AdjacencyMatrix } from "../graph/types.ts";


// BFSの1ステップ分の記録
export type BfsStep = {
    type: 'enqueue' | 'dequeue';
    vertex: number; // 頂点
    queue: number[]; // キューの状態
    order: number[]; // 訪問順序
}

// 幅優先探索のアルゴリズム
export function bfs(graph: AdjacencyMatrix, start: number) :BfsStep[] {
    const n = graph.length; // グラフの長さ
    const steps: BfsStep[] = [];
    const discovered: boolean[] = new Array(n).fill(false); // 探索(発見)済みか
    const queue: number[] = [];
    const order: number[] = [];

    // 開始地点をキューに追加して更新
    discovered[start] = true;
    queue.push(start);
    steps.push({type: 'enqueue', vertex: start, queue: [...queue], order: [...order]});

    // 幅優先探索の開始
    while (queue.length > 0) {
        const u = queue.shift()!; // 先頭を取り出す
        order.push(u); // 訪問順序に追加
        steps.push({type: 'dequeue', vertex:u, queue: [...queue], order: [...order]});

        // 隣接頂点を番号の小さい順に調べる
        for (let w = 0; w < n; w++) {
            // 隣接しているか && 発見済みか
            if (graph[u][w] !== 0 && !discovered[w]) {
                // 発見済みにしてキューに追加
                discovered[w] = true;
                queue.push(w);
                steps.push({type: 'enqueue', vertex: w, queue: [...queue], order: [...order]});
            }
        }
    }

    return steps;
}
