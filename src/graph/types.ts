/**
 * 隣接行列
 */
export type AdjacencyMatrix = number[][];

// 頂点を書く位置(SVG上の座標)
export type Point = {x: number; y: number};

// 向きのある辺
export type Edge = { from: number; to: number};