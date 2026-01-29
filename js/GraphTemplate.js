/**
 * GraphTemplate - Pre-defined graph structures and templates
 * Converted from GraphTemplate.php to JavaScript ES6 class
 * Provides various graph templates for visualization and testing
 */

import {
  GRAPH_TEMPLATE_EMPTY,
  GRAPH_TEMPLATE_K5,
  GRAPH_TEMPLATE_TESSELLATION,
  GRAPH_TEMPLATE_RAIL,
  GRAPH_TEMPLATE_CP4P10,
  GRAPH_TEMPLATE_CP3_4_17,
  GRAPH_TEMPLATE_CP3_4_18,
  GRAPH_TEMPLATE_CP3_4_19,
  GRAPH_TEMPLATE_TYPE_DIRECTED,
  GRAPH_TEMPLATE_TYPE_UNDIRECTED,
  EDGE_TYPE_DE,
  EDGE_TYPE_UDE
} from './constants.js';

/**
 * GraphTemplate class - Static methods for graph template operations
 */
export class GraphTemplate {
  /**
   * Graph templates database
   */
  static graphTemplates = {
    [GRAPH_TEMPLATE_EMPTY]: {
      internalAdjList: {},
      internalEdgeList: {}
    },
    [GRAPH_TEMPLATE_K5]: {
      internalAdjList: {
        0: { cxPercentage: 31.1, cyPercentage: 30, 1: 0, 2: 1, 3: 2, 4: 3 },
        1: { cxPercentage: 68.9, cyPercentage: 30, 0: 0, 2: 4, 3: 5, 4: 6 },
        2: { cxPercentage: 38.9, cyPercentage: 76, 0: 1, 1: 4, 3: 7, 4: 8 },
        3: { cxPercentage: 50, cyPercentage: 10, 0: 2, 1: 5, 2: 7, 4: 9 },
        4: { cxPercentage: 61.1, cyPercentage: 76, 0: 3, 1: 6, 2: 8, 3: 9 }
      },
      internalEdgeList: {
        0: { vertexA: 0, vertexB: 1 },
        1: { vertexA: 0, vertexB: 2 },
        2: { vertexA: 0, vertexB: 3 },
        3: { vertexA: 0, vertexB: 4 },
        4: { vertexA: 1, vertexB: 2 },
        5: { vertexA: 1, vertexB: 3 },
        6: { vertexA: 1, vertexB: 4 },
        7: { vertexA: 2, vertexB: 3 },
        8: { vertexA: 2, vertexB: 4 },
        9: { vertexA: 3, vertexB: 4 }
      }
    },
    [GRAPH_TEMPLATE_TESSELLATION]: {
      internalAdjList: {
        0: { cxPercentage: 22.2, cyPercentage: 10, 1: 0, 2: 1 },
        1: { cxPercentage: 22.2, cyPercentage: 34, 0: 0, 2: 2, 3: 3, 4: 4 },
        2: { cxPercentage: 38.9, cyPercentage: 22, 0: 1, 1: 2, 3: 5, 6: 6 },
        3: { cxPercentage: 55.6, cyPercentage: 34, 1: 3, 2: 5, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11 },
        4: { cxPercentage: 30.6, cyPercentage: 58, 1: 4, 3: 7, 5: 12 },
        5: { cxPercentage: 55.6, cyPercentage: 58, 3: 8, 4: 12, 7: 13 },
        6: { cxPercentage: 66.7, cyPercentage: 10, 2: 6, 3: 9, 8: 14 },
        7: { cxPercentage: 71.1, cyPercentage: 48, 3: 10, 5: 13, 8: 15 },
        8: { cxPercentage: 77.8, cyPercentage: 24, 3: 11, 6: 14, 7: 15 }
      },
      internalEdgeList: {
        0: { vertexA: 0, vertexB: 1 },
        1: { vertexA: 0, vertexB: 2 },
        2: { vertexA: 1, vertexB: 2 },
        3: { vertexA: 1, vertexB: 3 },
        4: { vertexA: 1, vertexB: 4 },
        5: { vertexA: 2, vertexB: 3 },
        6: { vertexA: 2, vertexB: 6 },
        7: { vertexA: 3, vertexB: 4 },
        8: { vertexA: 3, vertexB: 5 },
        9: { vertexA: 3, vertexB: 6 },
        10: { vertexA: 3, vertexB: 7 },
        11: { vertexA: 3, vertexB: 8 },
        12: { vertexA: 4, vertexB: 5 },
        13: { vertexA: 5, vertexB: 7 },
        14: { vertexA: 6, vertexB: 8 },
        15: { vertexA: 7, vertexB: 8 }
      }
    },
    [GRAPH_TEMPLATE_RAIL]: {
      internalAdjList: {
        0: { cxPercentage: 5.6, cyPercentage: 20, 1: 0 },
        1: { cxPercentage: 27.8, cyPercentage: 20, 0: 0, 2: 1, 6: 2, 7: 3 },
        2: { cxPercentage: 50, cyPercentage: 20, 1: 1, 3: 4, 7: 5, 8: 6 },
        3: { cxPercentage: 72.2, cyPercentage: 20, 2: 4, 4: 7, 8: 8 },
        4: { cxPercentage: 94.4, cyPercentage: 20, 3: 7 },
        5: { cxPercentage: 5.6, cyPercentage: 50, 6: 9 },
        6: { cxPercentage: 27.8, cyPercentage: 50, 1: 2, 5: 9, 7: 10 },
        7: { cxPercentage: 50, cyPercentage: 50, 1: 3, 2: 5, 6: 10, 8: 11 },
        8: { cxPercentage: 72.2, cyPercentage: 50, 2: 6, 3: 8, 7: 11, 9: 12 },
        9: { cxPercentage: 94.4, cyPercentage: 50, 8: 12 }
      },
      internalEdgeList: {
        0: { vertexA: 0, vertexB: 1 },
        1: { vertexA: 1, vertexB: 2 },
        2: { vertexA: 1, vertexB: 6 },
        3: { vertexA: 1, vertexB: 7 },
        4: { vertexA: 2, vertexB: 3 },
        5: { vertexA: 2, vertexB: 7 },
        6: { vertexA: 2, vertexB: 8 },
        7: { vertexA: 3, vertexB: 4 },
        8: { vertexA: 3, vertexB: 8 },
        9: { vertexA: 5, vertexB: 6 },
        10: { vertexA: 6, vertexB: 7 },
        11: { vertexA: 7, vertexB: 8 },
        12: { vertexA: 8, vertexB: 9 }
      }
    },
    [GRAPH_TEMPLATE_CP4P10]: {
      internalAdjList: {
        0: { cxPercentage: 38.9, cyPercentage: 30, 1: 0, 2: 1, 3: 2, 4: 3 },
        1: { cxPercentage: 50, cyPercentage: 10, 0: 0, 2: 4 },
        2: { cxPercentage: 61.1, cyPercentage: 30, 0: 1, 1: 4, 3: 5 },
        3: { cxPercentage: 50, cyPercentage: 50, 0: 2, 2: 5, 4: 6 },
        4: { cxPercentage: 38.9, cyPercentage: 70, 0: 3, 3: 6 }
      },
      internalEdgeList: {
        0: { vertexA: 0, vertexB: 1 },
        1: { vertexA: 0, vertexB: 2 },
        2: { vertexA: 0, vertexB: 3 },
        3: { vertexA: 0, vertexB: 4 },
        4: { vertexA: 1, vertexB: 2 },
        5: { vertexA: 2, vertexB: 3 },
        6: { vertexA: 3, vertexB: 4 }
      }
    }
  };

  /**
   * Template index for directed and undirected graphs
   */
  static graphTemplateIndex = {
    [GRAPH_TEMPLATE_TYPE_DIRECTED]: [
      GRAPH_TEMPLATE_CP3_4_17,
      GRAPH_TEMPLATE_CP3_4_18,
      GRAPH_TEMPLATE_CP3_4_19
    ],
    [GRAPH_TEMPLATE_TYPE_UNDIRECTED]: [
      GRAPH_TEMPLATE_K5,
      GRAPH_TEMPLATE_TESSELLATION,
      GRAPH_TEMPLATE_RAIL,
      GRAPH_TEMPLATE_CP4P10
    ]
  };

  /**
   * Get a graph template
   * @param {Object} params Parameters object with:
   *   - numVertex: number of vertices desired
   *   - directed: boolean
   *   - connected: boolean (optional)
   * @returns {Object} Graph template
   */
  static getGraph(params) {
    let template = JSON.parse(JSON.stringify(GraphTemplate.graphTemplates[GRAPH_TEMPLATE_EMPTY]));
    let templateBank;

    if (params.directed) {
      templateBank = GraphTemplate.graphTemplateIndex[GRAPH_TEMPLATE_TYPE_DIRECTED];
    } else {
      templateBank = GraphTemplate.graphTemplateIndex[GRAPH_TEMPLATE_TYPE_UNDIRECTED];
    }

    while (Object.keys(template.internalAdjList).length < params.numVertex) {
      const templateName = templateBank[Math.floor(Math.random() * templateBank.length)];
      template = JSON.parse(JSON.stringify(GraphTemplate.graphTemplates[templateName]));
    }

    GraphTemplate.reduceVertexUndirected(template, params.numVertex, params.connected || false);
    GraphTemplate.randomizeWeight(template);

    return template;
  }

  /**
   * Create state from graph template
   * @param {Object} graphTemplate The graph template
   * @param {Object} params Parameters object with:
   *   - displayWeight: boolean
   *   - directed: boolean
   * @returns {Object} Graph state
   */
  static createState(graphTemplate, params) {
    const internalAdjList = graphTemplate.internalAdjList;
    const internalEdgeList = graphTemplate.internalEdgeList;

    const state = {
      vl: {},
      el: {}
    };

    // Add vertices
    for (const key in internalAdjList) {
      state.vl[key] = {
        cxPercentage: internalAdjList[key].cxPercentage,
        cyPercentage: internalAdjList[key].cyPercentage,
        text: key
      };
    }

    // Add edges
    for (const key in internalEdgeList) {
      state.el[key] = {
        vertexA: internalEdgeList[key].vertexA,
        vertexB: internalEdgeList[key].vertexB,
        weight: internalEdgeList[key].weight || 1
      };

      if (params.displayWeight) {
        state.el[key].displayWeight = true;
      }

      if (params.directed) {
        state.el[key].type = EDGE_TYPE_DE;
      }
    }

    return state;
  }

  /**
   * Reduce vertices to desired count
   * @private
   */
  static reduceVertexUndirected(template, numVertex, connected) {
    let tempTemplate = JSON.parse(JSON.stringify(template));
    let indexList = Object.keys(tempTemplate.internalAdjList);

    while (indexList.length > 0) {
      if (Object.keys(tempTemplate.internalAdjList).length <= numVertex) break;

      const indexChosen = Math.floor(Math.random() * indexList.length);
      const index = indexList[indexChosen];

      const templateCopy = JSON.parse(JSON.stringify(tempTemplate));
      const adjacent = { ...tempTemplate.internalAdjList[index] };

      delete adjacent.cxPercentage;
      delete adjacent.cyPercentage;

      for (const key in adjacent) {
        delete templateCopy.internalAdjList[key][index];
      }

      for (const key in adjacent) {
        const edgeId = adjacent[key];
        delete templateCopy.internalEdgeList[edgeId];
      }

      delete templateCopy.internalAdjList[index];

      if (!connected || GraphTemplate.isConnected(templateCopy, false)) {
        tempTemplate = templateCopy;
      }

      indexList.splice(indexChosen, 1);
    }

    template.internalAdjList = tempTemplate.internalAdjList;
    template.internalEdgeList = tempTemplate.internalEdgeList;
  }

  /**
   * Randomize edge weights
   * @private
   */
  static randomizeWeight(template) {
    const weightList = [0];

    for (const key in template.internalEdgeList) {
      let weight = 0;

      while (weightList.includes(weight)) {
        weight = Math.floor(Math.random() * 99) + 1;
      }

      weightList.push(weight);
      template.internalEdgeList[key].weight = weight;
    }
  }

  /**
   * Check if graph is connected
   * @private
   */
  static isConnected(template, directed) {
    const visited = [];

    if (!directed) {
      const vertices = Object.keys(template.internalAdjList);
      const initVertex = vertices[0];
      const queue = [];

      visited.push(initVertex);

      const adjacent = { ...template.internalAdjList[initVertex] };
      delete adjacent.cxPercentage;
      delete adjacent.cyPercentage;

      for (const key in adjacent) {
        queue.push(key);
      }

      while (queue.length > 0) {
        const currVertex = queue.shift();

        if (!visited.includes(currVertex)) {
          visited.push(currVertex);

          const adjCurr = { ...template.internalAdjList[currVertex] };
          delete adjCurr.cxPercentage;
          delete adjCurr.cyPercentage;

          for (const key in adjCurr) {
            queue.push(key);
          }
        }
      }

      return visited.length === Object.keys(template.internalAdjList).length;
    }

    return true;
  }
}
