/**
 * 深さ優先探索の実装
 */
import type { AdjacencyMatrix } from "../graph/types.ts";

// DFSの1ステップ分の記録
export type DfsStep = {
    type: 'push' | 'pop';
    vertex: number; // 頂点
    stack: number[]; // スタックの中身
    order: number[]; // 訪問順序
}

// 深さ優先探索
export function dfs(graph: AdjacencyMatrix, start: number): DfsStep[] {
    const n = graph.length; // グラフの長さ
    const steps: DfsStep[] = [];
    const visited: boolean[] = new Array(n).fill(false); // 探索済みかどうか
    const stack: number[] = [];
    const order: number[] = [];

    // 開始地点をスタックに追加して更新
    visited[start] = true;
    order.push(start);
    stack.push(start);
    steps.push({type: 'push', vertex: start, stack: [...stack], order: [...order]});

    // 深さ優先探索のアルゴリズム
    while(stack.length > 0) {
        const u = stack[stack.length - 1]; // 取り出さずに先頭を見る
        
        // uの未訪問の隣接頂点のうち、番号が最も小さいものを探す
        let next = -1;
        for (let w = 0; w < n; w++) {
            if (graph[u][w] !== 0 && !visited[w]) {
                next = w;
                break;
            }
        }

        // 進める頂点が存在する場合
        if ( next !== -1) {
            // 訪問してスタックに積む
            visited[next] = true;
            order.push(next);
            stack.push(next);
            steps.push({type: 'push', vertex: next, stack: [...stack], order: [...order]});
        } else { // 行き止まりの場合
            // スタックからおろして一つ戻る
            stack.pop();
            steps.push({type: 'pop', vertex: u, stack: [...stack], order: [...order]});
        }
    }

    return steps;
}