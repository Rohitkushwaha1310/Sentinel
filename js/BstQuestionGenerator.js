/**
 * BST Question Generator
 * Converted from BstQuestionGenerator.php to JavaScript ES6 class
 * Generates random BST-related questions for quiz/test mode
 */

import { QuestionObject } from './QuestionObject.js';
import { BinarySearchTree } from './BinarySearchTree.js';
import { 
  QUESTION_TOPIC_BST,
  QUESTION_TYPE_BST_INSERT,
  QUESTION_TYPE_BST_DELETE,
  QUESTION_TYPE_BST_SEARCH,
  QUESTION_TYPE_BST_TRAVERSAL,
  QUESTION_TYPE_BST_CONSTRUCT,
  QUESTION_TYPE_BST_PREDECESSOR,
  QUESTION_TYPE_BST_SUCCESSOR,
  QUESTION_ANSWER_TYPE_ARRAY,
  QUESTION_ANSWER_TYPE_BOOLEAN,
  QUESTION_ANSWER_TYPE_NUMBER,
  TRAVERSAL_INORDER,
  TRAVERSAL_PREORDER,
  TRAVERSAL_POSTORDER
} from './constants.js';
import { randomInt, shuffle, unique } from './Misc.js';

/**
 * BST Question Generator class
 */
export class BstQuestionGenerator {
  constructor() {
    this.questionTopic = QUESTION_TOPIC_BST;
  }

  /**
   * Generate random BST questions
   * @param {Object} options Generation options
   * @returns {QuestionObject[]} Array of generated questions
   */
  generateQuestions(options = {}) {
    const {
      count = 10,
      minValue = 1,
      maxValue = 100,
      treeSize = 10,
      questionTypes = null
    } = options;

    const questions = [];
    const availableTypes = questionTypes || this._getAllQuestionTypes();

    for (let i = 0; i < count; i++) {
      const typeIndex = randomInt(0, availableTypes.length - 1);
      const questionType = availableTypes[typeIndex];

      let question = null;

      switch (questionType) {
        case QUESTION_TYPE_BST_INSERT:
          question = this._generateInsertQuestion(minValue, maxValue, treeSize);
          break;
        case QUESTION_TYPE_BST_DELETE:
          question = this._generateDeleteQuestion(minValue, maxValue, treeSize);
          break;
        case QUESTION_TYPE_BST_SEARCH:
          question = this._generateSearchQuestion(minValue, maxValue, treeSize);
          break;
        case QUESTION_TYPE_BST_TRAVERSAL:
          question = this._generateTraversalQuestion(minValue, maxValue, treeSize);
          break;
        case QUESTION_TYPE_BST_CONSTRUCT:
          question = this._generateConstructQuestion(minValue, maxValue, treeSize);
          break;
        case QUESTION_TYPE_BST_PREDECESSOR:
          question = this._generatePredecessorQuestion(minValue, maxValue, treeSize);
          break;
        case QUESTION_TYPE_BST_SUCCESSOR:
          question = this._generateSuccessorQuestion(minValue, maxValue, treeSize);
          break;
      }

      if (question) {
        questions.push(question);
      }
    }

    return questions;
  }

  /**
   * Generate insert question
   * @private
   */
  _generateInsertQuestion(minValue, maxValue, treeSize) {
    const bst = this._generateRandomBST(minValue, maxValue, treeSize);
    const insertValue = randomInt(minValue, maxValue);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BST_INSERT);
    question.setQuestionText(`Insert ${insertValue} into the BST containing [${bst.inorder().join(', ')}]`);
    question.setData({
      values: bst.inorder(),
      insertValue: insertValue,
      bstState: this._getBSTState(bst)
    });

    // Calculate answer - inorder traversal after insert
    bst.insert(insertValue);
    const expectedAnswer = bst.inorder();

    question.setAnswerType(QUESTION_ANSWER_TYPE_ARRAY);
    question.setAnswer(expectedAnswer);

    return question;
  }

  /**
   * Generate delete question
   * @private
   */
  _generateDeleteQuestion(minValue, maxValue, treeSize) {
    const bst = this._generateRandomBST(minValue, maxValue, treeSize);
    const values = bst.inorder();
    const deleteValue = values[randomInt(0, values.length - 1)];

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BST_DELETE);
    question.setQuestionText(`Delete ${deleteValue} from the BST containing [${values.join(', ')}]`);
    question.setData({
      values: values,
      deleteValue: deleteValue,
      bstState: this._getBSTState(bst)
    });

    // Calculate answer - inorder traversal after delete
    bst.delete(deleteValue);
    const expectedAnswer = bst.inorder();

    question.setAnswerType(QUESTION_ANSWER_TYPE_ARRAY);
    question.setAnswer(expectedAnswer);

    return question;
  }

  /**
   * Generate search question
   * @private
   */
  _generateSearchQuestion(minValue, maxValue, treeSize) {
    const bst = this._generateRandomBST(minValue, maxValue, treeSize);
    const values = bst.inorder();
    
    // 70% chance the value exists, 30% chance it doesn't
    let searchValue;
    if (Math.random() < 0.7) {
      searchValue = values[randomInt(0, values.length - 1)];
    } else {
      searchValue = randomInt(minValue, maxValue);
    }

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BST_SEARCH);
    question.setQuestionText(`Search for ${searchValue} in the BST containing [${values.join(', ')}]`);
    question.setData({
      values: values,
      searchValue: searchValue,
      bstState: this._getBSTState(bst)
    });

    const expectedAnswer = bst.search(searchValue);

    question.setAnswerType(QUESTION_ANSWER_TYPE_BOOLEAN);
    question.setAnswer(expectedAnswer);

    return question;
  }

  /**
   * Generate traversal question
   * @private
   */
  _generateTraversalQuestion(minValue, maxValue, treeSize) {
    const bst = this._generateRandomBST(minValue, maxValue, treeSize);
    const values = bst.inorder();
    const traversalTypes = [TRAVERSAL_INORDER, TRAVERSAL_PREORDER, TRAVERSAL_POSTORDER];
    const traversalType = traversalTypes[randomInt(0, traversalTypes.length - 1)];

    let traversalResult;
    let traversalName;

    switch (traversalType) {
      case TRAVERSAL_INORDER:
        traversalResult = bst.inorder();
        traversalName = 'Inorder';
        break;
      case TRAVERSAL_PREORDER:
        traversalResult = bst.preorder();
        traversalName = 'Preorder';
        break;
      case TRAVERSAL_POSTORDER:
        traversalResult = bst.postorder();
        traversalName = 'Postorder';
        break;
    }

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BST_TRAVERSAL);
    question.setQuestionText(`${traversalName} traversal of the BST containing [${values.join(', ')}]`);
    question.setData({
      values: values,
      traversalType: traversalType,
      traversalName: traversalName,
      bstState: this._getBSTState(bst)
    });

    question.setAnswerType(QUESTION_ANSWER_TYPE_ARRAY);
    question.setAnswer(traversalResult);

    return question;
  }

  /**
   * Generate construct question
   * @private
   */
  _generateConstructQuestion(minValue, maxValue, treeSize) {
    const count = randomInt(5, Math.min(treeSize, 10));
    const values = unique(
      Array.from({ length: count }, () => randomInt(minValue, maxValue))
    );

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BST_CONSTRUCT);
    question.setQuestionText(`Construct a BST by inserting values in order: [${values.join(', ')}]. What is the root value?`);
    question.setData({
      values: values
    });

    // Build BST
    const bst = new BinarySearchTree();
    for (const value of values) {
      bst.insert(value);
    }

    const root = bst.root ? bst.root.value : null;

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(root);

    return question;
  }

  /**
   * Generate predecessor question
   * @private
   */
  _generatePredecessorQuestion(minValue, maxValue, treeSize) {
    const bst = this._generateRandomBST(minValue, maxValue, treeSize);
    const values = bst.inorder();
    let targetValue = values[randomInt(1, values.length - 1)];

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BST_PREDECESSOR);
    question.setQuestionText(`Find the predecessor of ${targetValue} in the BST containing [${values.join(', ')}]`);
    question.setData({
      values: values,
      targetValue: targetValue,
      bstState: this._getBSTState(bst)
    });

    const predecessor = bst.getPredecessor(targetValue);

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(predecessor);

    return question;
  }

  /**
   * Generate successor question
   * @private
   */
  _generateSuccessorQuestion(minValue, maxValue, treeSize) {
    const bst = this._generateRandomBST(minValue, maxValue, treeSize);
    const values = bst.inorder();
    let targetValue = values[randomInt(0, values.length - 2)];

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BST_SUCCESSOR);
    question.setQuestionText(`Find the successor of ${targetValue} in the BST containing [${values.join(', ')}]`);
    question.setData({
      values: values,
      targetValue: targetValue,
      bstState: this._getBSTState(bst)
    });

    const successor = bst.getSuccessor(targetValue);

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(successor);

    return question;
  }

  /**
   * Generate random BST
   * @private
   */
  _generateRandomBST(minValue, maxValue, treeSize) {
    const bst = new BinarySearchTree();
    const count = randomInt(Math.max(3, treeSize - 5), treeSize);
    const values = unique(
      Array.from({ length: count }, () => randomInt(minValue, maxValue))
    );

    for (const value of values) {
      bst.insert(value);
    }

    return bst;
  }

  /**
   * Get BST state for visualization
   * @private
   */
  _getBSTState(bst) {
    const state = { nodes: {}, edges: [] };
    const visited = new Set();

    const traverse = (node, x = 0, y = 0, offset = 50) => {
      if (node === null) return;

      state.nodes[node.value] = {
        value: node.value,
        x: x,
        y: y,
        height: node.height
      };

      visited.add(node.value);

      if (node.left) {
        traverse(node.left, x - offset, y + 30, offset / 2);
        state.edges.push({ from: node.value, to: node.left.value });
      }

      if (node.right) {
        traverse(node.right, x + offset, y + 30, offset / 2);
        state.edges.push({ from: node.value, to: node.right.value });
      }
    };

    traverse(bst.root);
    return state;
  }

  /**
   * Get all available question types
   * @private
   */
  _getAllQuestionTypes() {
    return [
      QUESTION_TYPE_BST_INSERT,
      QUESTION_TYPE_BST_DELETE,
      QUESTION_TYPE_BST_SEARCH,
      QUESTION_TYPE_BST_TRAVERSAL,
      QUESTION_TYPE_BST_CONSTRUCT,
      QUESTION_TYPE_BST_PREDECESSOR,
      QUESTION_TYPE_BST_SUCCESSOR
    ];
  }

  /**
   * Generate single question by type
   * @param {string} questionType Question type constant
   * @param {Object} options Generation options
   * @returns {QuestionObject} Generated question
   */
  generateByType(questionType, options = {}) {
    const { minValue = 1, maxValue = 100, treeSize = 10 } = options;

    switch (questionType) {
      case QUESTION_TYPE_BST_INSERT:
        return this._generateInsertQuestion(minValue, maxValue, treeSize);
      case QUESTION_TYPE_BST_DELETE:
        return this._generateDeleteQuestion(minValue, maxValue, treeSize);
      case QUESTION_TYPE_BST_SEARCH:
        return this._generateSearchQuestion(minValue, maxValue, treeSize);
      case QUESTION_TYPE_BST_TRAVERSAL:
        return this._generateTraversalQuestion(minValue, maxValue, treeSize);
      case QUESTION_TYPE_BST_CONSTRUCT:
        return this._generateConstructQuestion(minValue, maxValue, treeSize);
      case QUESTION_TYPE_BST_PREDECESSOR:
        return this._generatePredecessorQuestion(minValue, maxValue, treeSize);
      case QUESTION_TYPE_BST_SUCCESSOR:
        return this._generateSuccessorQuestion(minValue, maxValue, treeSize);
      default:
        return null;
    }
  }
}
