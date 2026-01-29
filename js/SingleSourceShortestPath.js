/**
 * Single Source Shortest Path (SSSP) Implementation
 * Converted from SSSP.php to JavaScript ES6 class
 * Implements Dijkstra's algorithm
 */

const INFINITY = 1000000000;

/**
 * Edge class for graph
 */
class Edge {
  constructor(from, to, weight) {
    this.from = from;
    this.to = to;
    this.weight = weight;
  }
}

/**
 * Single Source Shortest Path class
 */
export class SingleSourceShortestPath {
  constructor() {
    this.init();
  }

  /**
   * Initialize SSSP
   */
  init() {
    this.adjList = {};
    this.distance = {};
    this.visited = {};
    this.parent = {};
    this.source = null;
  }

  /**
   * Clear all
   */
  clearAll() {
    this.init();
  }

  /**
   * Add vertex to graph
   * @param {number|string} vertex Vertex to add
   */
  addVertex(vertex) {
    if (!this.adjList[vertex]) {
      this.adjList[vertex] = [];
      this.distance[vertex] = INFINITY;
      this.visited[vertex] = false;
      this.parent[vertex] = null;
    }
  }

  /**
   * Add edge to graph
   * @param {number|string} from Source vertex
   * @param {number|string} to Destination vertex
   * @param {number} weight Edge weight
   */
  addEdge(from, to, weight) {
    this.addVertex(from);
    this.addVertex(to);
    this.adjList[from].push(new Edge(from, to, weight));
  }

  /**
   * Get all vertices
   * @returns {Array} Array of vertex keys
   */
  getAllVertices() {
    return Object.keys(this.adjList);
  }

  /**
   * Get all edges
   * @returns {Edge[]} Array of edges
   */
  getAllEdges() {
    const edges = [];
    for (const vertex in this.adjList) {
      edges.push(...this.adjList[vertex]);
    }
    return edges;
  }

  /**
   * Dijkstra's algorithm
   * @param {number|string} source Source vertex
   * @returns {Object} Distance and path information
   */
  dijkstra(source) {
    this.source = source;

    // Initialize distances
    for (const vertex in this.adjList) {
      this.distance[vertex] = INFINITY;
      this.visited[vertex] = false;
      this.parent[vertex] = null;
    }

    this.distance[source] = 0;
    const unvisited = new Set(Object.keys(this.adjList));

    while (unvisited.size > 0) {
      // Find unvisited vertex with minimum distance
      let minVertex = null;
      let minDist = INFINITY;

      for (const vertex of unvisited) {
        if (this.distance[vertex] < minDist) {
          minDist = this.distance[vertex];
          minVertex = vertex;
        }
      }

      if (minVertex === null || minDist === INFINITY) break;

      unvisited.delete(minVertex);
      this.visited[minVertex] = true;

      // Update distances of neighbors
      const neighbors = this.adjList[minVertex] || [];
      for (const edge of neighbors) {
        const neighbor = edge.to;
        const newDist = this.distance[minVertex] + edge.weight;

        if (newDist < this.distance[neighbor]) {
          this.distance[neighbor] = newDist;
          this.parent[neighbor] = minVertex;
        }
      }
    }

    return {
      distance: { ...this.distance },
      parent: { ...this.parent }
    };
  }

  /**
   * Get shortest path to a vertex
   * @param {number|string} destination Destination vertex
   * @returns {Array} Path from source to destination
   */
  getPath(destination) {
    const path = [];
    let current = destination;

    while (current !== null) {
      path.unshift(current);
      current = this.parent[current];
    }

    // Check if path is valid
    if (path[0] === this.source) {
      return path;
    }
    return [];
  }

  /**
   * Get distance to a vertex
   * @param {number|string} vertex Destination vertex
   * @returns {number} Distance from source
   */
  getDistance(vertex) {
    return this.distance[vertex];
  }

  /**
   * Build random graph
   * @param {number} numVertices Number of vertices
   * @param {number} density Edge density (0-1)
   */
  buildRandomGraph(numVertices, density = 0.5) {
    // Add vertices
    for (let i = 0; i < numVertices; i++) {
      this.addVertex(i);
    }

    // Add random edges
    for (let i = 0; i < numVertices; i++) {
      for (let j = 0; j < numVertices; j++) {
        if (i !== j && Math.random() < density) {
          const weight = Math.floor(Math.random() * 99) + 1;
          this.addEdge(i, j, weight);
        }
      }
    }
  }

  /**
   * Convert to graph state for visualization
   * @returns {Object} Graph state
   */
  toGraphState() {
    const graphState = { vl: {}, el: {} };

    // Add vertices
    const vertices = this.getAllVertices();
    const vertexCount = vertices.length;
    const angleStep = (2 * Math.PI) / vertexCount;

    for (let i = 0; i < vertexCount; i++) {
      const vertex = vertices[i];
      const angle = i * angleStep;
      const x = 50 + 40 * Math.cos(angle);
      const y = 50 + 40 * Math.sin(angle);

      graphState.vl[vertex] = {
        cxPercentage: x,
        cyPercentage: y,
        text: vertex,
        distance: this.distance[vertex] === INFINITY ? '∞' : this.distance[vertex]
      };
    }

    // Add edges
    const edges = this.getAllEdges();
    let edgeId = 0;

    for (const edge of edges) {
      graphState.el[edgeId++] = {
        vertexA: edge.from,
        vertexB: edge.to,
        weight: edge.weight,
        isShortestPath: this.isPartOfShortestPath(edge)
      };
    }

    return graphState;
  }

  /**
   * Check if edge is part of shortest path tree
   * @private
   */
  isPartOfShortestPath(edge) {
    return this.parent[edge.to] === edge.from && this.distance[edge.to] === this.distance[edge.from] + edge.weight;
  }

  /**
   * Get shortest paths from source to all vertices
   * @returns {Object} Map of vertex to shortest distance
   */
  getShortestDistances() {
    return { ...this.distance };
  }

  /**
   * Get shortest path tree
   * @returns {Array} Array of edges in shortest path tree
   */
  getShortestPathTree() {
    const tree = [];

    for (const vertex in this.parent) {
      if (this.parent[vertex] !== null) {
        const parentVertex = this.parent[vertex];
        const edges = this.adjList[parentVertex] || [];

        for (const edge of edges) {
          if (edge.to === vertex) {
            tree.push(edge);
            break;
          }
        }
      }
    }

    return tree;
  }
}
