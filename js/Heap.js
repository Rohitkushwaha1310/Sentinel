/**
 * Heap Implementation (Min/Max)
 * Converted from Heap.php to JavaScript ES6 class
 */

const INFINITY = 1000000000;

export class Heap {
  constructor(isMin = true) {
    this.heapArr = [INFINITY]; // 1-indexed array
    this.min = isMin;
  }

  /**
   * Clear all elements
   */
  clearAll() {
    this.heapArr = [INFINITY];
  }

  /**
   * Build a random heap
   * @param {number} amt Number of elements
   */
  buildRandomHeap(amt) {
    const values = [];
    for (let i = 0; i < amt; i++) {
      const newElement = Math.floor(Math.random() * 99) + 1;
      if (!values.includes(newElement)) {
        values.push(newElement);
      } else {
        i--;
      }
    }
    this.heapify(values);
  }

  /**
   * Build an unshifted (invalid) heap
   * @param {number} amt Number of elements
   */
  buildUnshiftedHeap(amt) {
    const values = [];
    for (let i = 0; i < amt; i++) {
      const newElement = Math.floor(Math.random() * 99) + 1;
      if (!values.includes(newElement)) {
        values.push(newElement);
      } else {
        i--;
      }
    }
    this.heapArr = this.heapArr.concat(values);
  }

  /**
   * Heapify an array
   * @param {number[]} arr Array to heapify
   * @returns {number[]} Elements that were shifted down
   */
  heapify(arr) {
    this.heapArr = this.heapArr.concat(arr);
    const shiftedDown = [];

    for (let i = this.heapArr.length - 1; i >= 1; i--) {
      const value = this.heapArr[i];
      const shiftDownSequence = [];
      this.shiftDown(i, shiftDownSequence);
      if (shiftDownSequence.length > 0) {
        shiftedDown.push(value);
      }
    }

    return shiftedDown;
  }

  /**
   * Convert heap to graph state for visualization
   * @returns {Object} Graph state with vertices and edges
   */
  toGraphState() {
    const graphState = { vl: {}, el: {} };

    for (let i = 1; i < this.heapArr.length; i++) {
      const level = Math.floor(Math.log2(i));
      const nodeInLevel = Math.pow(2, level);

      const vertexState = {
        cxPercentage: (((i - nodeInLevel) * 2 + 1) * (100 / (nodeInLevel * 2))),
        cyPercentage: 10 * (level + 1),
        text: this.heapArr[i]
      };
      graphState.vl[i] = vertexState;

      if (i !== 1) {
        const edgeState = {
          vertexA: this.parent(i),
          vertexB: i
        };
        graphState.el[i] = edgeState;
      }
    }

    return graphState;
  }

  /**
   * Get all elements in the heap
   * @returns {number[]} Array of all elements
   */
  getAllElements() {
    return this.heapArr.slice(1);
  }

  /**
   * Insert a value into the heap
   * @param {number} val Value to insert
   * @returns {number[]} Shift-up sequence
   */
  insert(val) {
    const shiftUpSequence = [];
    if (this.heapArr.includes(val)) return shiftUpSequence;

    this.heapArr.push(val);
    this.shiftUp(this.heapArr.length - 1, shiftUpSequence);
    return shiftUpSequence;
  }

  /**
   * Extract maximum (or minimum for min-heap)
   * @returns {number[]} Shift-down sequence
   */
  extractMax() {
    const shiftDownSequence = [];
    if (this.heapArr.length === 1) return shiftDownSequence;

    const maxValue = this.heapArr[1];
    this.heapArr[1] = this.heapArr[this.heapArr.length - 1];
    this.heapArr.pop();

    if (this.heapArr.length > 1) {
      this.shiftDown(1, shiftDownSequence);
    }

    return shiftDownSequence;
  }

  /**
   * Perform partial heap sort
   * @param {number} amt Number of elements to extract
   */
  partialHeapSort(amt) {
    while (this.heapArr.length > 1 && amt > 0) {
      this.extractMax();
      amt--;
    }
  }

  /**
   * Get heap size
   * @returns {number} Number of elements
   */
  size() {
    return this.heapArr.length - 1;
  }

  /**
   * Get root element
   * @returns {number} Root element
   */
  getRoot() {
    return this.heapArr[1];
  }

  /**
   * Get all leaf nodes
   * @returns {number[]} Array of leaf values
   */
  getLeaves() {
    const lowerBound = Math.ceil(this.heapArr.length / 2);
    const ans = [];
    for (let i = lowerBound; i < this.heapArr.length; i++) {
      ans.push(this.heapArr[i]);
    }
    return ans;
  }

  /**
   * Get all internal nodes
   * @returns {number[]} Array of internal node values
   */
  getInternal() {
    const ans = [];
    const lowerBound = Math.ceil(this.heapArr.length / 2);
    for (let i = 2; i < lowerBound; i++) {
      ans.push(this.heapArr[i]);
    }
    return ans;
  }

  /**
   * Swap a parent with one of its children
   */
  swap() {
    const parentI = Math.floor(Math.random() * Math.floor((this.heapArr.length - 1) / 2)) + 1;
    const childI = this.left(parentI);
    const temp = this.heapArr[parentI];
    this.heapArr[parentI] = this.heapArr[childI];
    this.heapArr[childI] = temp;
  }

  /**
   * Shift up operation for heap
   * @private
   */
  shiftUp(i, shiftUpSequence) {
    if (i === 0 || i === 1) return;

    const parentIdx = this.parent(i);
    const parentVal = this.heapArr[parentIdx];
    const currentVal = this.heapArr[i];

    if (this.min) {
      if (currentVal < parentVal) {
        shiftUpSequence.push(parentVal);
        this.heapArr[i] = parentVal;
        this.heapArr[parentIdx] = currentVal;
        this.shiftUp(parentIdx, shiftUpSequence);
      }
    } else {
      if (currentVal > parentVal) {
        shiftUpSequence.push(parentVal);
        this.heapArr[i] = parentVal;
        this.heapArr[parentIdx] = currentVal;
        this.shiftUp(parentIdx, shiftUpSequence);
      }
    }
  }

  /**
   * Shift down operation for heap
   * @private
   */
  shiftDown(i, shiftDownSequence) {
    if (this.left(i) > this.heapArr.length - 1) return;

    let leftChild = this.heapArr[this.left(i)];
    let rightChild = this.right(i) <= this.heapArr.length - 1 ? this.heapArr[this.right(i)] : -1;

    if (this.min) {
      if (rightChild === -1) {
        rightChild = INFINITY;
      }

      if (this.heapArr[i] > Math.min(leftChild, rightChild)) {
        const temp = this.heapArr[i];
        if (leftChild < rightChild) {
          shiftDownSequence.push(this.heapArr[this.left(i)]);
          this.heapArr[i] = this.heapArr[this.left(i)];
          this.heapArr[this.left(i)] = temp;
          this.shiftDown(this.left(i), shiftDownSequence);
        } else if (rightChild !== INFINITY) {
          shiftDownSequence.push(this.heapArr[this.right(i)]);
          this.heapArr[i] = this.heapArr[this.right(i)];
          this.heapArr[this.right(i)] = temp;
          this.shiftDown(this.right(i), shiftDownSequence);
        }
      }
    } else {
      if (rightChild === -1) {
        rightChild = -INFINITY;
      }

      if (this.heapArr[i] < Math.max(leftChild, rightChild)) {
        const temp = this.heapArr[i];
        if (leftChild > rightChild) {
          shiftDownSequence.push(this.heapArr[this.left(i)]);
          this.heapArr[i] = this.heapArr[this.left(i)];
          this.heapArr[this.left(i)] = temp;
          this.shiftDown(this.left(i), shiftDownSequence);
        } else if (rightChild !== -INFINITY) {
          shiftDownSequence.push(this.heapArr[this.right(i)]);
          this.heapArr[i] = this.heapArr[this.right(i)];
          this.heapArr[this.right(i)] = temp;
          this.shiftDown(this.right(i), shiftDownSequence);
        }
      }
    }
  }

  /**
   * Get parent index
   * @private
   */
  parent(i) {
    return Math.floor(i / 2);
  }

  /**
   * Get left child index
   * @private
   */
  left(i) {
    return 2 * i;
  }

  /**
   * Get right child index
   * @private
   */
  right(i) {
    return 2 * i + 1;
  }
}
