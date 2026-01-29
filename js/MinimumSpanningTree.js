/**
 * Minimum Spanning Tree (MST) Implementation
 * Converted from MST.php to JavaScript ES6 classes
 */

import { UnionFind } from './UnionFind.js';

/**
 * Pair class for MST edges
 */
class Pair {
  constructor(vertex, weight) {
    this.vertex = vertex;
    this.weight = weight;
  }

  v() {
    return this.vertex;
  }

  w() {
    return this.weight;
  }

  toString() {
    return `(${this.vertex},${this.weight})`;
  }
}

/**
 * Triple class for graph edges
 */
class Triple {
  constructor(from, to, weight) {
    this.from = from;
    this.to = to;
    this.weight = weight;
  }

  from() {
    return this.from;
  }

  to() {
    return this.to;
  }

  weight() {
    return this.weight;
  }

  toString() {
    return `(${this.from},${this.to},${this.weight})`;
  }
}

/**
 * Minimum Spanning Tree class
 */
export class MinimumSpanningTree {
  constructor(isMin = true) {
    this.min = isMin;
    this.init();
  }

  /**
   * Initialize MST
   */
  init() {
    this.size = Math.floor(Math.random() * 3) + 6; // 6-8
    this.adjList = {};
    this.edgeList = [];
    this.graphTemplate = null;
  }

  /**
   * Clear all
   */
  clearAll() {
    this.init();
  }

  /**
   * Generate adjacency list from graph template
   * @param {Object} graph Graph template
   */
  generateAdjList(graph) {
    const adjList = graph.internalAdjList || {};
    const edges = graph.internalEdgeList || {};

    for (const vertexKey in adjList) {
      const tempList = [];
      const vertexEdges = adjList[vertexKey];

      for (const neighborKey in vertexEdges) {
        if (!isNaN(neighborKey)) {
          const edgeId = vertexEdges[neighborKey];
          const weight = edges[edgeId]?.weight || 0;
          tempList.push(new Pair(neighborKey, weight));
        }
      }

      this.adjList[vertexKey] = tempList;
    }
  }

  /**
   * Generate edge list from graph template
   * @param {Object} graph Graph template
   */
  generateEdgeList(graph) {
    const edges = graph.internalEdgeList || {};

    for (const edgeKey in edges) {
      const edge = edges[edgeKey];
      this.edgeList.push(new Triple(edge.vertexA, edge.vertexB, edge.weight));
    }
  }

  /**
   * Convert to graph state for visualization
   * @returns {Object} Graph state
   */
  toGraphState() {
    return {
      vl: {},
      el: {},
      displayWeight: true,
      directed: false
    };
  }

  /**
   * Get all vertices
   * @returns {Array} Array of vertex keys
   */
  getAllElements() {
    return Object.keys(this.adjList);
  }

  /**
   * Get graph size
   * @returns {number} Number of vertices
   */
  getSize() {
    return this.size;
  }

  /**
   * Prim's algorithm for MST
   * @param {number|string} start Starting vertex
   * @returns {Triple[]} MST edges
   */
  prim(start) {
    const edgeSet = [];
    const vertexSet = [start];
    const pq = [];

    // Add all neighbors of start vertex
    const neighbors = this.adjList[start] || [];
    for (const neighbor of neighbors) {
      pq.push(new Triple(start, neighbor.v(), neighbor.w()));
    }

    // Sort priority queue by weight
    pq.sort((a, b) => a.weight - b.weight);

    while (pq.length > 0) {
      const edge = pq.shift();
      const v = edge.to;

      if (!vertexSet.includes(v)) {
        vertexSet.push(v);
        edgeSet.push(edge);

        // Add neighbors of v to priority queue
        const vNeighbors = this.adjList[v] || [];
        for (const neighbor of vNeighbors) {
          pq.push(new Triple(v, neighbor.v(), neighbor.w()));
        }

        // Re-sort priority queue
        pq.sort((a, b) => a.weight - b.weight);
      }
    }

    return edgeSet;
  }

  /**
   * Kruskal's algorithm for MST
   * @returns {Triple[]} MST edges
   */
  kruskal() {
    const ufds = new UnionFind();
    const edgeQ = [...this.edgeList];
    const vertices = this.getAllElements();

    for (const vertex of vertices) {
      ufds.insert(vertex);
    }

    // Sort edges by weight
    edgeQ.sort((a, b) => a.weight - b.weight);

    const edgeSet = [];
    while (edgeQ.length > 0) {
      const edge = edgeQ.shift();

      if (!ufds.isSameSet(edge.from, edge.to)) {
        edgeSet.push(edge);
        ufds.unionSet(edge.from, edge.to);
      }
    }

    return edgeSet;
  }

  /**
   * Find minimax (maximum edge weight on path between two vertices in MST)
   * @param {number|string} start Starting vertex
   * @param {number|string} end Ending vertex
   * @returns {Object} Path and maximum weight
   */
  minimax(start, end) {
    const tree = this.prim(start);
    const treeAdj = {};

    // Build adjacency list from MST
    for (const edge of tree) {
      const v1 = edge.from;
      const v2 = edge.to;
      const w = edge.weight;

      if (!treeAdj[v1]) treeAdj[v1] = [];
      if (!treeAdj[v2]) treeAdj[v2] = [];

      treeAdj[v1].push(new Pair(v2, w));
      treeAdj[v2].push(new Pair(v1, w));
    }

    // DFS to find path
    const stack = [start];
    const visited = {};
    const parent = {};

    visited[start] = true;

    while (stack.length > 0) {
      const u = stack.pop();
      const neighbors = treeAdj[u] || [];

      for (const neighbor of neighbors) {
        const v = neighbor.v();
        if (!visited[v]) {
          visited[v] = true;
          parent[v] = u;
          stack.push(v);
        }
      }
    }

    // Backward traverse to find maximum weight on path
    let maxWeight = 0;
    let v = end;

    while (parent[v]) {
      const p = parent[v];
      const neighbors = treeAdj[p] || [];

      for (const neighbor of neighbors) {
        if (neighbor.v() === v) {
          maxWeight = Math.max(maxWeight, neighbor.w());
          break;
        }
      }
      v = p;
    }

    return {
      maxWeight: maxWeight,
      path: [start, end]
    };
  }
}
