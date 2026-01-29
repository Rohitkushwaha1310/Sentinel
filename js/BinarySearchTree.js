/**
 * Binary Search Tree Node
 * Represents a single node in a BST
 */
class BSTNode {
  constructor(value) {
    this.key = value;
    this.value = value;
    this.height = 1;
    this.parent = null;
    this.leftChild = null;
    this.rightChild = null;
    this.cxPercentage = 50;
    this.cyPercentage = 10;
  }

  /**
   * Get property value
   */
  get(property) {
    if (property in this) {
      return this[property];
    }
    return undefined;
  }

  /**
   * Set property value
   */
  set(property, value) {
    if (property in this) {
      this[property] = value;
    }
    return this;
  }
}

/**
 * Binary Search Tree (BST) Implementation
 * Converted from BST.php to JavaScript ES6 class
 */
export class BinarySearchTree {
  constructor() {
    this.init();
  }

  /**
   * Initialize or reset the BST
   */
  init() {
    this.root = null;
    this.height = 0;
    this.elements = new Map(); // Using Map instead of PHP array for better performance
    this.isValidBst = true;
  }

  /**
   * Clear all elements from the tree
   */
  clearAll() {
    this.init();
  }

  /**
   * Get all elements (node values) in the tree
   * @returns {number[]} Array of all node values
   */
  getAllElements() {
    return Array.from(this.elements.keys());
  }

  /**
   * Get the height of the tree
   * @returns {number} Height of the tree
   */
  getHeight() {
    return this.height;
  }

  /**
   * Check if the tree is a valid BST
   * @returns {boolean} True if valid BST
   */
  isValid() {
    return this.isValidBst;
  }

  /**
   * Convert tree to graph state for visualization
   * @returns {Object} Graph state with vertices and edges
   */
  toGraphState() {
    const graphState = { vl: {}, el: {} };

    for (const [key, node] of this.elements.entries()) {
      const isRoot = node.parent === null;
      const vertexState = {
        cxPercentage: node.cxPercentage,
        cyPercentage: node.cyPercentage,
        text: node.value
      };
      graphState.vl[key] = vertexState;

      if (!isRoot) {
        const edgeState = {
          vertexA: node.parent.key,
          vertexB: node.key
        };
        graphState.el[key] = edgeState;
      }
    }

    return graphState;
  }

  /**
   * Insert random elements into the tree
   * @param {number} amt Number of elements to insert
   * @returns {number[]} Sequence of inserted values
   */
  insertRandomElements(amt) {
    const insertionSequence = [];

    for (let i = 0; i < amt; i++) {
      const newElement = Math.floor(Math.random() * 99) + 1;
      if (!this.elements.has(newElement)) {
        this.insert(newElement);
        insertionSequence.push(newElement);
      } else {
        i--;
      }
    }

    return insertionSequence;
  }

  /**
   * Generate a random BST with height limit
   * @param {number} amt Number of nodes
   * @param {number} heightLimit Maximum height allowed
   * @returns {number[]} Insertion sequence
   */
  generateRandomBst(amt, heightLimit) {
    const insertionSequence = [];
    amt = Math.min(amt, Math.pow(2, heightLimit) - 1);

    for (let i = 0; i < amt; i++) {
      const newElement = Math.floor(Math.random() * 99) + 1;
      if (!this.elements.has(newElement)) {
        this.insert(newElement);
        if (this.height > heightLimit) {
          this.delete(newElement);
          i--;
        } else {
          insertionSequence.push(newElement);
        }
      } else {
        i--;
      }
    }
    return insertionSequence;
  }

  /**
   * Generate a balanced (uniform) random BST
   * @param {number} amt Number of nodes
   * @returns {number[]} Insertion sequence
   */
  generateRandomUniformBst(amt) {
    const insertionSequence = [];
    const tempInsertionSequence = new Set();

    for (let i = 0; i < amt; i++) {
      const newElement = Math.floor(Math.random() * 99) + 1;
      if (!tempInsertionSequence.has(newElement)) {
        tempInsertionSequence.add(newElement);
      } else {
        i--;
      }
    }

    let temp = Array.from(tempInsertionSequence);
    temp.sort((a, b) => a - b);

    for (let i = Math.floor(temp.length / 2); i >= 0; i--) {
      this.insert(temp[i]);
      insertionSequence.push(temp[i]);
      if ((i !== temp.length - i) && i !== 0) {
        this.insert(temp[temp.length - i]);
        insertionSequence.push(temp[temp.length - i]);
      }
    }

    return insertionSequence;
  }

  /**
   * Generate a linked-list style BST (ascending or descending)
   * @param {number} amt Number of nodes
   * @param {boolean} direction True for ascending, false for descending
   * @returns {number[]} Insertion sequence
   */
  generateLinkedListBst(amt, direction = true) {
    const insertionSequence = [];
    const tempInsertionSequence = new Set();

    for (let i = 0; i < amt; i++) {
      const newElement = Math.floor(Math.random() * 99) + 1;
      if (!tempInsertionSequence.has(newElement)) {
        tempInsertionSequence.add(newElement);
      } else {
        i--;
      }
    }

    let sequence = Array.from(tempInsertionSequence);
    sequence.sort((a, b) => a - b);

    if (!direction) {
      sequence.reverse();
    }

    for (const value of sequence) {
      this.insert(value);
      insertionSequence.push(value);
    }

    return insertionSequence;
  }

  /**
   * Get minimum value in the tree
   * @returns {number} Minimum value
   */
  getMinValue() {
    const temp = this.getAllElements();
    temp.sort((a, b) => a - b);
    return temp[0];
  }

  /**
   * Get maximum value in the tree
   * @returns {number} Maximum value
   */
  getMaxValue() {
    const temp = this.getAllElements();
    temp.sort((a, b) => b - a);
    return temp[0];
  }

  /**
   * Get kth smallest value in the tree
   * @param {number} k Position (1-indexed)
   * @returns {number} Kth smallest value
   */
  getKthSmallestValue(k) {
    const temp = this.getAllElements();
    temp.sort((a, b) => a - b);
    return temp[k - 1];
  }

  /**
   * Get all leaf nodes
   * @returns {number[]} Array of leaf node values
   */
  getAllLeaves() {
    const leaves = [];

    for (const [key, node] of this.elements.entries()) {
      const noLeftChild = node.leftChild === null;
      const noRightChild = node.rightChild === null;

      if (noLeftChild && noRightChild) {
        leaves.push(key);
      }
    }

    return leaves;
  }

  /**
   * Get root node value
   * @returns {number|null} Root node value
   */
  getRoot() {
    return this.root;
  }

  /**
   * Get all internal nodes (non-leaf, non-root nodes with at least one child)
   * @returns {number[]} Array of internal node values
   */
  getAllInternal() {
    const internal = [];

    for (const [key, node] of this.elements.entries()) {
      const noLeftChild = node.leftChild === null;
      const noRightChild = node.rightChild === null;
      const isRoot = node.parent === null;

      if (!isRoot && !(noLeftChild && noRightChild)) {
        internal.push(key);
      }
    }

    return internal;
  }

  /**
   * Check if the tree is an AVL tree (balanced)
   * @returns {boolean} True if tree is AVL
   */
  isAvl() {
    for (const [key, node] of this.elements.entries()) {
      const leftChildHeight = node.leftChild ? node.leftChild.height : -1;
      const rightChildHeight = node.rightChild ? node.rightChild.height : -1;

      if (Math.abs(leftChildHeight - rightChildHeight) >= 2) {
        return false;
      }
    }
    return true;
  }

  /**
   * Find successor of a value
   * @param {number} val Value to find successor for
   * @returns {number[]} Path to successor
   */
  successor(val) {
    const successorSequence = [];
    const node = this.elements.get(val);

    if (!node) return successorSequence;

    successorSequence.push(val);

    if (node.rightChild !== null) {
      let current = node.rightChild;
      while (current.leftChild !== null) {
        successorSequence.push(current.value);
        current = current.leftChild;
      }
      successorSequence.push(current.value);
    } else {
      let current = node;
      while (current.parent !== null) {
        current = current.parent;
        successorSequence.push(current.value);
        if (current.value > val) break;
      }
    }

    return successorSequence;
  }

  /**
   * Find predecessor of a value
   * @param {number} val Value to find predecessor for
   * @returns {number[]} Path to predecessor
   */
  predecessor(val) {
    const predecessorSequence = [];
    const node = this.elements.get(val);

    if (!node) return predecessorSequence;

    predecessorSequence.push(val);

    if (node.leftChild !== null) {
      let current = node.leftChild;
      while (current.rightChild !== null) {
        predecessorSequence.push(current.value);
        current = current.rightChild;
      }
      predecessorSequence.push(current.value);
    } else {
      let current = node;
      while (current.parent !== null) {
        current = current.parent;
        predecessorSequence.push(current.value);
        if (current.value < val) break;
      }
    }

    return predecessorSequence;
  }

  /**
   * Search for a value in the tree
   * @param {number} val Value to search for
   * @returns {number[]} Search path
   */
  search(val) {
    const searchSequence = [];
    let node = this.elements.get(this.root);

    while (node !== null && node.value !== val) {
      searchSequence.push(node.value);

      if (val > node.value) {
        node = node.rightChild;
      } else {
        node = node.leftChild;
      }
    }

    if (node && node.value === val) {
      searchSequence.push(val);
    }

    return searchSequence;
  }

  /**
   * In-order traversal (Left, Root, Right)
   * @returns {number[]} In-order traversal sequence
   */
  inorderTraversal() {
    const traversalSequence = [];
    if (this.root !== null) {
      this.inorderTraversalRec(this.elements.get(this.root), traversalSequence);
    }
    return traversalSequence;
  }

  inorderTraversalRec(node, traversalSequence) {
    if (node === null) return;
    this.inorderTraversalRec(node.leftChild, traversalSequence);
    traversalSequence.push(node.value);
    this.inorderTraversalRec(node.rightChild, traversalSequence);
  }

  /**
   * Pre-order traversal (Root, Left, Right)
   * @returns {number[]} Pre-order traversal sequence
   */
  preorderTraversal() {
    const traversalSequence = [];
    if (this.root !== null) {
      this.preorderTraversalRec(this.elements.get(this.root), traversalSequence);
    }
    return traversalSequence;
  }

  preorderTraversalRec(node, traversalSequence) {
    if (node === null) return;
    traversalSequence.push(node.value);
    this.preorderTraversalRec(node.leftChild, traversalSequence);
    this.preorderTraversalRec(node.rightChild, traversalSequence);
  }

  /**
   * Post-order traversal (Left, Right, Root)
   * @returns {number[]} Post-order traversal sequence
   */
  postorderTraversal() {
    const traversalSequence = [];
    if (this.root !== null) {
      this.postorderTraversalRec(this.elements.get(this.root), traversalSequence);
    }
    return traversalSequence;
  }

  postorderTraversalRec(node, traversalSequence) {
    if (node === null) return;
    this.postorderTraversalRec(node.leftChild, traversalSequence);
    this.postorderTraversalRec(node.rightChild, traversalSequence);
    traversalSequence.push(node.value);
  }

  /**
   * Insert a value into the tree
   * @param {number} val Value to insert
   */
  insert(val) {
    const newNode = new BSTNode(val);
    let cxPercent = 50;
    let cyPercent = 10;
    let xDifferencePercent = 50;

    this.elements.set(val, newNode);

    if (this.root === null) {
      this.root = val;
      newNode.height = 1;
    } else {
      let parentNode = null;
      let node = this.elements.get(this.root);

      do {
        xDifferencePercent /= 2;
        cyPercent += 10;
        parentNode = node;

        if (newNode.value > parentNode.value) {
          node = parentNode.rightChild;
          cxPercent += xDifferencePercent;
        } else {
          node = parentNode.leftChild;
          cxPercent -= xDifferencePercent;
        }
      } while (node !== null);

      if (newNode.value > parentNode.value) {
        parentNode.rightChild = newNode;
      } else {
        parentNode.leftChild = newNode;
      }

      newNode.parent = parentNode;
      newNode.height = 1 + parentNode.height;

      this.updateHeightUp(newNode);
    }

    newNode.cxPercentage = cxPercent;
    newNode.cyPercentage = cyPercent;
  }

  /**
   * Delete a value from the tree
   * @param {number} val Value to delete
   */
  delete(val) {
    const node = this.elements.get(val);
    if (!node) return;

    const noLeftChild = node.leftChild === null;
    const noRightChild = node.rightChild === null;
    const isRoot = node.parent === null;

    if (noLeftChild && noRightChild) {
      if (isRoot) {
        this.clearAll();
      } else {
        const parentNode = node.parent;
        if (node.value > parentNode.value) {
          parentNode.rightChild = null;
        } else {
          parentNode.leftChild = null;
        }
        this.updateHeightUp(parentNode);
      }
    } else if (noLeftChild) {
      const rightChildNode = node.rightChild;
      const parentNode = node.parent;
      rightChildNode.parent = parentNode;

      if (node.value > parentNode.value) {
        parentNode.rightChild = rightChildNode;
      } else {
        parentNode.leftChild = rightChildNode;
      }

      this.updateHeightUp(parentNode);
    } else if (noRightChild) {
      const leftChildNode = node.leftChild;
      const parentNode = node.parent;
      leftChildNode.parent = parentNode;

      if (node.value > parentNode.value) {
        parentNode.rightChild = leftChildNode;
      } else {
        parentNode.leftChild = leftChildNode;
      }

      this.updateHeightUp(parentNode);
    } else {
      // Node has both children
      const successorSequence = this.successor(val);
      const successorVal = successorSequence[successorSequence.length - 1];
      const successorNode = this.elements.get(successorVal);
      const successorRightChildNode = successorNode.rightChild;
      const successorParentNode = successorNode.parent;
      const parentNode = node.parent;
      const rightChildNode = node.rightChild;
      const leftChildNode = node.leftChild;

      if (successorRightChildNode) {
        successorRightChildNode.parent = successorParentNode;
      }

      if (successorNode.value > successorParentNode.value) {
        successorParentNode.rightChild = successorRightChildNode;
      } else {
        successorParentNode.leftChild = successorRightChildNode;
      }

      successorNode.parent = parentNode;
      successorNode.leftChild = leftChildNode;
      successorNode.rightChild = rightChildNode;
      successorNode.height = node.height;

      leftChildNode.parent = successorNode;
      rightChildNode.parent = successorNode;

      if (successorNode.value > parentNode.value) {
        parentNode.rightChild = successorNode;
      } else {
        parentNode.leftChild = successorNode;
      }

      this.updateHeightUp(successorParentNode);
    }

    this.elements.delete(val);
  }

  /**
   * Swap two node values
   * @param {number} val1 First value
   * @param {number} val2 Second value
   * @returns {boolean} Validity of BST after swap
   */
  swap(val1, val2) {
    const allKeys = this.getAllElements();
    if (!(allKeys.includes(val1) && allKeys.includes(val2))) {
      return this.isValidBst;
    }

    const node1 = this.elements.get(val1);
    const node2 = this.elements.get(val2);

    node1.value = val2;
    node2.value = val1;

    this.isValidBst = false;

    return this.isValidBst;
  }

  /**
   * Recursively update height from node upwards to root
   * @private
   */
  updateHeightUp(node) {
    const noLeftChild = node.leftChild === null;
    const noRightChild = node.rightChild === null;
    const isRoot = node.parent === null;

    if (noLeftChild && noRightChild) {
      node.height = 0;
    } else if (noLeftChild) {
      node.height = node.rightChild.height + 1;
    } else if (noRightChild) {
      node.height = node.leftChild.height + 1;
    } else {
      node.height = Math.max(node.rightChild.height, node.leftChild.height) + 1;
    }

    if (!isRoot) {
      this.updateHeightUp(node.parent);
    } else {
      this.height = node.height;
    }
  }

  /**
   * Recursively update height from node downwards
   * @private
   */
  updateHeightDown(node) {
    const noLeftChild = node.leftChild === null;
    const noRightChild = node.rightChild === null;
    const isRoot = node.parent === null;

    let leftChildHeight = -1;
    let rightChildHeight = -1;

    if (!noRightChild) {
      this.updateHeightDown(node.rightChild);
      rightChildHeight = node.rightChild.height;
    }
    if (!noLeftChild) {
      this.updateHeightDown(node.leftChild);
      leftChildHeight = node.leftChild.height;
    }

    node.height = Math.max(leftChildHeight, rightChildHeight) + 1;
    if (isRoot) this.height = node.height;
  }

  /**
   * Update coordinates for visualization
   * @private
   */
  updateCoordinate() {
    if (this.root !== null) {
      this.updateCoordinateRec(this.elements.get(this.root), 50, 10, 25);
    }
  }

  /**
   * Recursively update coordinates
   * @private
   */
  updateCoordinateRec(node, cxPercentage, cyPercentage, cxDifferencePercent) {
    const noLeftChild = node.leftChild === null;
    const noRightChild = node.rightChild === null;

    node.cxPercentage = cxPercentage;
    node.cyPercentage = cyPercentage;

    if (!noLeftChild) {
      this.updateCoordinateRec(node.leftChild, cxPercentage - cxDifferencePercent, cyPercentage + 10, cxDifferencePercent / 2);
    }
    if (!noRightChild) {
      this.updateCoordinateRec(node.rightChild, cxPercentage + cxDifferencePercent, cyPercentage + 10, cxDifferencePercent / 2);
    }
  }
}
