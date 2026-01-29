/**
 * QuestionObject - Represents a single question in the DSA visualization
 * Converted from QuestionObject.php to JavaScript ES6 class
 * 
 * Contains:
 * - Question topic (BST, heap, etc.)
 * - Question type (search, insert, etc.)
 * - Question sub-type (delete AVL vertex for exactly one left rotation, etc.)
 * - Question parameters (values to be searched/inserted/deleted, etc.)
 * - Answer type (MCQ, click on vertices, etc.)
 * - Answer amount (one or multiple)
 * - Answer parameters (MCQ choices, range of values, etc.)
 * - Order matters (true or false)
 * - Allow "no possible answer"
 * - Graph State Object (frames to be sent to GraphWidget)
 * - Answer to the question (will NOT be sent to client)
 */

export class QuestionObject {
  constructor() {
    this.qTopic = null;
    this.qType = null;
    this.qParams = null; // Misc. values, such as the node being searched in BST search sequence question
    this.aType = null;
    this.aParams = null; // Misc. values, such as MCQ choices, range, etc.
    this.aAmt = null;
    this.ordered = null;
    this.allowNoAnswer = null;
    this.graphState = null;
    this.internalDS = null;
  }

  /**
   * Get property value
   * @param {string} property - Property name
   * @returns {*} Property value
   */
  get(property) {
    if (property in this) {
      return this[property];
    }
    return undefined;
  }

  /**
   * Set property value
   * @param {string} property - Property name
   * @param {*} value - Property value
   * @returns {QuestionObject} - This object for chaining
   */
  set(property, value) {
    if (property in this) {
      this[property] = value;
    }
    return this;
  }

  /**
   * Convert object to JSON string
   * @returns {string} - JSON string representation
   */
  toJsonObject() {
    const obj = {
      qTopic: this.qTopic,
      qType: this.qType,
      qParams: this.qParams,
      aType: this.aType,
      aParams: this.aParams,
      aAmt: this.aAmt,
      ordered: this.ordered,
      allowNoAnswer: this.allowNoAnswer,
      graphState: this.graphState
    };
    return JSON.stringify(obj);
  }

  /**
   * Convert JSON string to QuestionObject
   * @param {string} jsonStr - JSON string
   * @returns {QuestionObject} - New QuestionObject instance
   */
  static fromJsonObject(jsonStr) {
    const qObj = new QuestionObject();
    try {
      const qObjJson = JSON.parse(jsonStr);

      qObj.qTopic = qObjJson.qTopic || null;
      qObj.qType = qObjJson.qType || null;
      qObj.qParams = qObjJson.qParams || null;
      qObj.aType = qObjJson.aType || null;
      qObj.aParams = qObjJson.aParams || null;
      qObj.aAmt = qObjJson.aAmt || null;
      qObj.ordered = qObjJson.ordered || null;
      qObj.allowNoAnswer = qObjJson.allowNoAnswer || null;
      qObj.graphState = qObjJson.graphState || null;
      qObj.internalDS = qObjJson.internalDS || null;
    } catch (e) {
      console.error("Error parsing JSON to QuestionObject:", e);
    }

    return qObj;
  }

  /**
   * Create a deep copy of this object
   * @returns {QuestionObject} - Deep copy of this object
   */
  clone() {
    const cloned = new QuestionObject();
    cloned.qTopic = this.qTopic;
    cloned.qType = this.qType;
    cloned.qParams = this.qParams ? JSON.parse(JSON.stringify(this.qParams)) : null;
    cloned.aType = this.aType;
    cloned.aParams = this.aParams ? JSON.parse(JSON.stringify(this.aParams)) : null;
    cloned.aAmt = this.aAmt;
    cloned.ordered = this.ordered;
    cloned.allowNoAnswer = this.allowNoAnswer;
    cloned.graphState = this.graphState ? JSON.parse(JSON.stringify(this.graphState)) : null;
    cloned.internalDS = this.internalDS ? JSON.parse(JSON.stringify(this.internalDS)) : null;
    return cloned;
  }
}
