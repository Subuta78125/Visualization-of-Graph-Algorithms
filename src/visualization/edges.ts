/**
 * 探索木の辺を求める
 */
import type { Edge } from "../graph/types";
import type { BfsStep } from "../algorithms/bfs";
import type { DfsStep } from "../algorithms/dfs";

// BFSの探索木の辺を求める
export function bfsTreeEdges(steps: BfsStep[]): Edge[] {
    const edges: Edge[] = [];
    let current = -1; // 直前にdequeueした頂点
    for (const s of steps) {
        if (s.type === 'dequeue') {
            current = s.vertex;
        } else if (current !== -1) {
            edges.push({ from: current, to: s.vertex });
        }
    }
    return edges;
}

// DFSの探索木を求める
export function dfsTreeEdges(steps: DfsStep[]): Edge[] {
    const edges: Edge[] = [];
    for(const s of steps) {
        if (s.type === 'push' && s.stack.length >= 2) {
            edges.push({ from: s.stack[s.stack.length - 2], to: s.vertex });
        }
    }
    return edges;
}

// ダイクストラ法のprev配列から最短経路木の辺を求める
export function prevTreeEdges(prev: number[]): Edge[] {
    return prev.flatMap((p, v) => (p === -1 ? [] : [{from: p, to: v}]));
}

// 頂点の並び[0, 1, 2]を辺の並び[0→1, 1→2]にする
export function pathToEdges(path: number[]): Edge[] {
    return path.slice(1).map((v, i) => ({from: path[i], to:v}));
}