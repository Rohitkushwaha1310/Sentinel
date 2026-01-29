/**
 * AVL Tree Implementation (Self-Balancing BST)
 * Converted from AVL.php to JavaScript ES6 class
 * Maintains balance factor for automatic rebalancing
 */

/**
 * AVL Node class extending BST functionality
 */
class AVLNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }

  /**
   * Get balance factor
   * @returns {number} Balance factor (height_left - height_right)
   */
  getBalanceFactor() {
    const leftHeight = this.left ? this.left.height : 0;
    const rightHeight = this.right ? this.right.height : 0;
    return leftHeight - rightHeight;
  }

  /**
   * Update height based on children
   */
  updateHeight() {
    const leftHeight = this.left ? this.left.height : 0;
    const rightHeight = this.right ? this.right.height : 0;
    this.height = 1 + Math.max(leftHeight, rightHeight);
  }
}

/**
 * AVL Tree class - Self-balancing Binary Search Tree
 */
export class AVLTree {
  constructor() {
    this.root = null;
  }

  /**
   * Insert a value into the AVL tree
   * @param {number|string} value Value to insert
   * @returns {boolean} True if insertion successful, false if duplicate
   */
  insert(value) {
    const oldSize = this.size();
    this.root = this._insertNode(this.root, value);
    return this.size() > oldSize;
  }

  /**
   * Private recursive insert method
   * @private
   */
  _insertNode(node, value) {
    // Regular BST insertion
    if (node === null) {
      return new AVLNode(value);
    }

    if (value < node.value) {
      node.left = this._insertNode(node.left, value);
    } else if (value > node.value) {
      node.right = this._insertNode(node.right, value);
    } else {
      // Duplicate - return unchanged
      return node;
    }

    // Update height
    node.updateHeight();

    // Get balance factor
    const balance = node.getBalanceFactor();

    // Left-Left case
    if (balance > 1 && value < node.left.value) {
      return this._rotateRight(node);
    }

    // Right-Right case
    if (balance < -1 && value > node.right.value) {
      return this._rotateLeft(node);
    }

    // Left-Right case
    if (balance > 1 && value > node.left.value) {
      node.left = this._rotateLeft(node.left);
      return this._rotateRight(node);
    }

    // Right-Left case
    if (balance < -1 && value < node.right.value) {
      node.right = this._rotateRight(node.right);
      return this._rotateLeft(node);
    }

    return node;
  }

  /**
   * Delete a value from the AVL tree
   * @param {number|string} value Value to delete
   * @returns {boolean} True if deletion successful, false if not found
   */
  delete(value) {
    const oldSize = this.size();
    this.root = this._deleteNode(this.root, value);
    return this.size() < oldSize;
  }

  /**
   * Private recursive delete method
   * @private
   */
  _deleteNode(node, value) {
    if (node === null) {
      return null;
    }

    if (value < node.value) {
      node.left = this._deleteNode(node.left, value);
    } else if (value > node.value) {
      node.right = this._deleteNode(node.right, value);
    } else {
      // Node found
      if (node.left === null) {
        return node.right;
      } else if (node.right === null) {
        return node.left;
      }

      // Node with two children
      let minRight = node.right;
      while (minRight.left !== null) {
        minRight = minRight.left;
      }
      node.value = minRight.value;
      node.right = this._deleteNode(node.right, minRight.value);
    }

    if (node === null) {
      return null;
    }

    // Update height
    node.updateHeight();

    // Get balance factor
    const balance = node.getBalanceFactor();

    // Left-Left case
    if (balance > 1 && node.left.getBalanceFactor() >= 0) {
      return this._rotateRight(node);
    }

    // Left-Right case
    if (balance > 1 && node.left.getBalanceFactor() < 0) {
      node.left = this._rotateLeft(node.left);
      return this._rotateRight(node);
    }

    // Right-Right case
    if (balance < -1 && node.right.getBalanceFactor() <= 0) {
      return this._rotateLeft(node);
    }

    // Right-Left case
    if (balance < -1 && node.right.getBalanceFactor() > 0) {
      node.right = this._rotateRight(node.right);
      return this._rotateLeft(node);
    }

    return node;
  }

  /**
   * Right rotation
   * @private
   */
  _rotateRight(y) {
    const x = y.left;
    const T2 = x.right;

    x.right = y;
    y.left = T2;

    y.updateHeight();
    x.updateHeight();

    return x;
  }

  /**
   * Left rotation
   * @private
   */
  _rotateLeft(x) {
    const y = x.right;
    const T2 = y.left;

    y.left = x;
    x.right = T2;

    x.updateHeight();
    y.updateHeight();

    return y;
  }

  /**
   * Search for a value
   * @param {number|string} value Value to search
   * @returns {boolean} True if value exists
   */
  search(value) {
    return this._searchNode(this.root, value) !== null;
  }

  /**
   * Private recursive search method
   * @private
   */
  _searchNode(node, value) {
    if (node === null) {
      return null;
    }

    if (value === node.value) {
      return node;
    }

    if (value < node.value) {
      return this._searchNode(node.left, value);
    }

    return this._searchNode(node.right, value);
  }

  /**
   * Get inorder traversal
   * @returns {Array} Array of values in inorder sequence
   */
  inorder() {
    const result = [];
    this._inorderHelper(this.root, result);
    return result;
  }

  /**
   * Private inorder traversal helper
   * @private
   */
  _inorderHelper(node, result) {
    if (node === null) return;
    this._inorderHelper(node.left, result);
    result.push(node.value);
    this._inorderHelper(node.right, result);
  }

  /**
   * Get preorder traversal
   * @returns {Array} Array of values in preorder sequence
   */
  preorder() {
    const result = [];
    this._preorderHelper(this.root, result);
    return result;
  }

  /**
   * Private preorder traversal helper
   * @private
   */
  _preorderHelper(node, result) {
    if (node === null) return;
    result.push(node.value);
    this._preorderHelper(node.left, result);
    this._preorderHelper(node.right, result);
  }

  /**
   * Get postorder traversal
   * @returns {Array} Array of values in postorder sequence
   */
  postorder() {
    const result = [];
    this._postorderHelper(this.root, result);
    return result;
  }

  /**
   * Private postorder traversal helper
   * @private
   */
  _postorderHelper(node, result) {
    if (node === null) return;
    this._postorderHelper(node.left, result);
    this._postorderHelper(node.right, result);
    result.push(node.value);
  }

  /**
   * Get size of tree
   * @returns {number} Number of nodes
   */
  size() {
    return this._sizeHelper(this.root);
  }

  /**
   * Private size helper
   * @private
   */
  _sizeHelper(node) {
    if (node === null) return 0;
    return 1 + this._sizeHelper(node.left) + this._sizeHelper(node.right);
  }

  /**
   * Get height of tree
   * @returns {number} Height of tree
   */
  height() {
    return this.root ? this.root.height : 0;
  }

  /**
   * Check if tree is empty
   * @returns {boolean} True if tree is empty
   */
  isEmpty() {
    return this.root === null;
  }

  /**
   * Clear the tree
   */
  clear() {
    this.root = null;
  }

  /**
   * Get all values in array
   * @returns {Array} All values in inorder
   */
  toArray() {
    return this.inorder();
  }

  /**
   * Check if tree is balanced (AVL property)
   * @returns {boolean} True if all nodes are balanced
   */
  isBalanced() {
    return this._isBalancedHelper(this.root);
  }

  /**
   * Private balanced check helper
   * @private
   */
  _isBalancedHelper(node) {
    if (node === null) return true;

    const balance = node.getBalanceFactor();
    if (Math.abs(balance) > 1) return false;

    return this._isBalancedHelper(node.left) && this._isBalancedHelper(node.right);
  }

  /**
   * Get tree structure for visualization
   * @returns {Object} Tree structure with coordinates
   */
  getTreeStructure() {
    const structure = {};
    this._getStructureHelper(this.root, structure);
    return structure;
  }

  /**
   * Private tree structure helper
   * @private
   */
  _getStructureHelper(node, structure, x = 0, y = 0, offset = 50) {
    if (node === null) return;

    structure[node.value] = {
      value: node.value,
      x: x,
      y: y,
      height: node.height,
      balance: node.getBalanceFactor()
    };

    if (node.left) {
      this._getStructureHelper(node.left, structure, x - offset, y + 30, offset / 2);
    }

    if (node.right) {
      this._getStructureHelper(node.right, structure, x + offset, y + 30, offset / 2);
    }
  }

  /**
   * Get minimum value
   * @returns {number|string|null} Minimum value or null if empty
   */
  getMin() {
    if (this.root === null) return null;
    let current = this.root;
    while (current.left !== null) {
      current = current.left;
    }
    return current.value;
  }

  /**
   * Get maximum value
   * @returns {number|string|null} Maximum value or null if empty
   */
  getMax() {
    if (this.root === null) return null;
    let current = this.root;
    while (current.right !== null) {
      current = current.right;
    }
    return current.value;
  }

  /**
   * Get successor (next greater element)
   * @param {number|string} value Current value
   * @returns {number|string|null} Successor or null if not found
   */
  getSuccessor(value) {
    let node = this._searchNode(this.root, value);
    if (node === null) return null;

    if (node.right !== null) {
      let current = node.right;
      while (current.left !== null) {
        current = current.left;
      }
      return current.value;
    }

    let successor = null;
    let current = this.root;

    while (current !== null) {
      if (value < current.value) {
        successor = current.value;
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return successor;
  }

  /**
   * Get predecessor (next smaller element)
   * @param {number|string} value Current value
   * @returns {number|string|null} Predecessor or null if not found
   */
  getPredecessor(value) {
    let node = this._searchNode(this.root, value);
    if (node === null) return null;

    if (node.left !== null) {
      let current = node.left;
      while (current.right !== null) {
        current = current.right;
      }
      return current.value;
    }

    let predecessor = null;
    let current = this.root;

    while (current !== null) {
      if (value > current.value) {
        predecessor = current.value;
        current = current.right;
      } else {
        current = current.left;
      }
    }

    return predecessor;
  }
}
