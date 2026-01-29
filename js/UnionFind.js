/**
 * Union-Find Disjoint Set (UFDS) Implementation
 * Converted from UFDS.php to JavaScript ES6 class
 */

export class UnionFind {
  constructor() {
    this.init();
  }

  /**
   * Initialize or reset the data structure
   */
  init() {
    this.elements = {};
    this.setAmt = 0;
  }

  /**
   * Clear all elements
   */
  clearAll() {
    this.init();
  }

  /**
   * Convert to graph state for visualization
   * @returns {Object} Graph state with vertices and edges
   */
  toGraphState() {
    const graphState = { vl: {}, el: {} };
    this.layoutGraph();

    for (const [key, value] of Object.entries(this.elements)) {
      const isRoot = value.parent === key;
      const vertexState = {
        cxPercentage: value.cxPercentage,
        cyPercentage: value.cyPercentage,
        text: key
      };
      graphState.vl[key] = vertexState;

      if (!isRoot) {
        const edgeState = {
          vertexA: value.parent,
          vertexB: key
        };
        graphState.el[key] = edgeState;
      }
    }

    return graphState;
  }

  /**
   * Layout the graph for visualization
   * @private
   */
  layoutGraph() {
    // Find all roots (first level)
    let firstLevel = 0;
    const roots = [];

    for (const key in this.elements) {
      this.elements[key].cxPercentage = 0;
      this.elements[key].cyPercentage = 0;
      this.elements[key].drawn = 0;

      if (this.elements[key].parent === key) {
        firstLevel++;
      }
    }

    const sectionWidth = 100 / firstLevel;
    let xCoord = sectionWidth / 2;
    const yCoord = 10;

    for (const key in this.elements) {
      if (this.elements[key].parent === key) {
        roots.push(key);
        this.elements[key].drawn = 1;
        this.elements[key].cxPercentage = xCoord;
        this.elements[key].cyPercentage = yCoord;
        xCoord += sectionWidth;
      }
    }

    let currSubSection = 0;
    for (const root of roots) {
      this.drawRest(root, sectionWidth, currSubSection++, 1);
    }
  }

  /**
   * Recursively draw the rest of the tree
   * @private
   */
  drawRest(root, subSectionWidth, currSubSection, level) {
    let totalChild = 0;
    const childs = [];

    for (const key in this.elements) {
      if (this.elements[key].parent === root && this.elements[key].drawn !== 1) {
        totalChild++;
      }
    }

    if (totalChild <= 0) return;

    const vertexDistance = subSectionWidth / totalChild;
    let xCoord = (this.elements[root].cxPercentage - subSectionWidth / 2) + (vertexDistance / 2);
    const yCoord = 10 + 10 * level;

    for (const key in this.elements) {
      if (this.elements[key].parent === root && this.elements[key].drawn !== 1) {
        childs.push(key);
        this.elements[key].drawn = 1;
        this.elements[key].cxPercentage = xCoord;
        this.elements[key].cyPercentage = yCoord;
        xCoord += vertexDistance;
      }
    }

    let currSubSection1 = 0;
    for (const child of childs) {
      this.drawRest(child, vertexDistance, currSubSection1++, level + 1);
    }
  }

  /**
   * Update rank of roots
   * @private
   */
  updateRankRoot() {
    for (const key in this.elements) {
      const arr = this.findSetNoPathCompression(key);
      this.elements[arr[arr.length - 1]].rank = arr.length;
    }
  }

  /**
   * Get all elements
   * @returns {Object} Elements map
   */
  getAllElements() {
    return this.elements;
  }

  /**
   * Get number of disjoint sets
   * @returns {number} Number of sets
   */
  getSetAmt() {
    return this.setAmt;
  }

  /**
   * Insert a single element
   * @param {number|string} val Value to insert
   */
  insert(val) {
    this.elements[val] = {
      parent: val,
      rank: 0,
      setSize: 1,
      cxPercentage: 0,
      cyPercentage: 0,
      drawn: 0
    };
    this.setAmt++;
  }

  /**
   * Insert multiple elements and build union-find structure
   * @param {number} amt Number of elements
   * @param {number} desiredSetAmt Desired number of sets
   */
  insertElements(amt, desiredSetAmt) {
    const setSizeLimit = Math.floor(amt / desiredSetAmt) + 1;
    const iterationLimit = 1000;

    for (let i = 0; i < amt; i++) {
      this.insert(i);
    }

    for (let i = 0; i < iterationLimit && this.setAmt > desiredSetAmt; i++) {
      this.unionSetBuildUfds(
        Math.floor(Math.random() * amt),
        Math.floor(Math.random() * amt),
        setSizeLimit
      );
    }

    this.updateRankRoot();
  }

  /**
   * Union set for building UFDS
   * @private
   */
  unionSetBuildUfds(val1, val2, setSizeLimit) {
    const arr1 = this.findSet(val1);
    const arr2 = this.findSet(val2);

    const root1 = arr1[arr1.length - 1];
    const root2 = arr2[arr2.length - 1];

    if (root1 === root2) return;
    if (this.elements[root1].setSize > setSizeLimit) return;
    if (this.elements[root2].setSize > setSizeLimit) return;

    const rank1 = this.elements[root1].rank;
    const rank2 = this.elements[root2].rank;

    if (rank1 > rank2) {
      this.elements[root2].parent = root1;
      this.elements[root1].setSize += this.elements[root2].setSize;
    } else {
      this.elements[root1].parent = root2;
      if (rank1 === rank2) {
        this.elements[root2].rank++;
      }
      this.elements[root2].setSize += this.elements[root1].setSize;
    }

    this.setAmt--;
  }

  /**
   * Check if two elements are in the same set (without path compression)
   * @param {number|string} val1 First element
   * @param {number|string} val2 Second element
   * @returns {boolean} True if same set
   */
  isSameSetNoPathCompression(val1, val2) {
    const arr1 = this.findSetNoPathCompression(val1);
    const arr2 = this.findSetNoPathCompression(val2);
    return arr1[arr1.length - 1] === arr2[arr2.length - 1];
  }

  /**
   * Check if two elements are in the same set (with path compression)
   * @param {number|string} val1 First element
   * @param {number|string} val2 Second element
   * @returns {boolean} True if same set
   */
  isSameSet(val1, val2) {
    const arr1 = this.findSet(val1);
    const arr2 = this.findSet(val2);
    return arr1[arr1.length - 1] === arr2[arr2.length - 1];
  }

  /**
   * Find set with path compression
   * @param {number|string} val Element to find
   * @returns {Array} Path to root
   */
  findSet(val) {
    let root = val;
    const originalVal = val;
    const findSetSequence = [];

    do {
      findSetSequence.push(root);
      val = root;
      root = this.elements[val].parent;
    } while (val !== root);

    this.compressPath(originalVal, root);
    return findSetSequence;
  }

  /**
   * Union two sets
   * @param {number|string} val1 First element
   * @param {number|string} val2 Second element
   */
  unionSet(val1, val2) {
    const arr1 = this.findSet(val1);
    const arr2 = this.findSet(val2);

    const root1 = arr1[arr1.length - 1];
    const root2 = arr2[arr2.length - 1];

    if (root1 === root2) return;

    const rank1 = this.elements[root1].rank;
    const rank2 = this.elements[root2].rank;

    if (rank1 > rank2) {
      this.elements[root2].parent = root1;
      this.elements[root1].setSize += this.elements[root2].setSize;
    } else {
      this.elements[root1].parent = root2;
      if (rank1 === rank2) {
        this.elements[root2].rank++;
      }
      this.elements[root2].setSize += this.elements[root1].setSize;
    }

    this.setAmt--;
  }

  /**
   * Union two sets without path compression
   * @param {number|string} val1 First element
   * @param {number|string} val2 Second element
   */
  unionSetNoPathCompression(val1, val2) {
    const arr1 = this.findSetNoPathCompression(val1);
    const arr2 = this.findSetNoPathCompression(val2);

    const root1 = arr1[arr1.length - 1];
    const root2 = arr2[arr2.length - 1];

    if (root1 === root2) return;

    const rank1 = this.elements[root1].rank;
    const rank2 = this.elements[root2].rank;

    if (rank1 > rank2) {
      this.elements[root2].parent = root1;
    } else {
      this.elements[root1].parent = root2;
      if (rank1 === rank2) {
        this.elements[root2].rank++;
      }
    }

    this.setAmt--;
  }

  /**
   * Find set without path compression
   * @param {number|string} val Element to find
   * @returns {Array} Path to root
   */
  findSetNoPathCompression(val) {
    let root = val;
    const findSetSequence = [];

    do {
      findSetSequence.push(root);
      val = root;
      root = this.elements[val].parent;
    } while (val !== root);

    return findSetSequence;
  }

  /**
   * Compress path from node to root
   * @private
   */
  compressPath(val, root) {
    this.elements[val].parent = root;
  }
}
