/**
 * Utility Functions for DSA Visualization
 * Converted from Misc.php to JavaScript ES6 module
 */

/**
 * Encode an array of JSON strings into a single JSON array string
 * @param {string[]} arrJsonStr - Array of JSON strings
 * @returns {string} - JSON array string
 */
export function arrayOfJsonStringEncoder(arrJsonStr) {
  return "[" + arrJsonStr.join(",") + "]";
}

/**
 * Make a deep recursive copy of an object or array
 * @param {*} source - Source object/array to copy
 * @returns {*} - Deep copy of source
 * @throws {Error} If source is not an object or array
 */
export function deepCopy(source) {
  // Handle null and undefined
  if (source === null || source === undefined) {
    return source;
  }

  // Handle primitives
  if (typeof source !== 'object') {
    return source;
  }

  // Handle Date
  if (source instanceof Date) {
    return new Date(source.getTime());
  }

  // Handle Array
  if (Array.isArray(source)) {
    return source.map(item => deepCopy(item));
  }

  // Handle Object
  if (typeof source === 'object') {
    const copy = {};
    for (const key in source) {
      if (source.hasOwnProperty(key)) {
        copy[key] = deepCopy(source[key]);
      }
    }
    return copy;
  }

  return source;
}

/**
 * Alias for deepCopy function for compatibility
 * @param {*} source - Source object/array to copy
 * @returns {*} - Deep copy of source
 */
export function arrayCopy(source) {
  return deepCopy(source);
}

/**
 * Random integer generator
 * @param {number} min - Minimum value (inclusive)
 * @param {number} max - Maximum value (inclusive)
 * @returns {number} - Random integer between min and max
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Shuffle an array using Fisher-Yates algorithm
 * @param {Array} array - Array to shuffle
 * @returns {Array} - Shuffled array
 */
export function shuffle(array) {
  const arr = deepCopy(array);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Check if an object is empty
 * @param {Object} obj - Object to check
 * @returns {boolean} - True if object is empty
 */
export function isEmpty(obj) {
  return Object.keys(obj).length === 0;
}

/**
 * Get unique elements from an array
 * @param {Array} arr - Array to process
 * @returns {Array} - Array with unique elements
 */
export function unique(arr) {
  return [...new Set(arr)];
}

/**
 * Merge multiple objects into one
 * @param {...Object} objects - Objects to merge
 * @returns {Object} - Merged object
 */
export function mergeObjects(...objects) {
  return Object.assign({}, ...objects);
}

/**
 * Sort an array numerically
 * @param {Array} arr - Array to sort
 * @param {boolean} ascending - Sort in ascending order (default: true)
 * @returns {Array} - Sorted array
 */
export function sortNumeric(arr, ascending = true) {
  const copy = deepCopy(arr);
  copy.sort((a, b) => ascending ? a - b : b - a);
  return copy;
}
