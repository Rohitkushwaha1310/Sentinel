/**
 * MST Question Generator
 * Converted from MstQuestionGenerator.php to JavaScript ES6 class
 * Generates random MST-related questions for quiz/test mode
 */

import { QuestionObject } from './QuestionObject.js';
import { MinimumSpanningTree } from './MinimumSpanningTree.js';
import {
  QUESTION_TOPIC_MST,
  QUESTION_TYPE_MST_PRIM,
  QUESTION_TYPE_MST_KRUSKAL,
  QUESTION_TYPE_MST_COST,
  QUESTION_TYPE_MST_EDGE_COUNT,
  QUESTION_ANSWER_TYPE_ARRAY,
  QUESTION_ANSWER_TYPE_NUMBER
} from './constants.js';
import { randomInt, unique } from './Misc.js';

/**
 * Pair helper class for MST
 */
class Pair {
  constructor(first, second) {
    this.first = first;
    this.second = second;
  }
}

/**
 * MST Question Generator class
 */
export class MstQuestionGenerator {
  constructor() {
    this.questionTopic = QUESTION_TOPIC_MST;
  }

  /**
   * Generate random MST questions
   * @param {Object} options Generation options
   * @returns {QuestionObject[]} Array of generated questions
   */
  generateQuestions(options = {}) {
    const {
      count = 5,
      minVertices = 4,
      maxVertices = 8,
      minWeight = 1,
      maxWeight = 50,
      questionTypes = null
    } = options;

    const questions = [];
    const availableTypes = questionTypes || this._getAllQuestionTypes();

    for (let i = 0; i < count; i++) {
      const typeIndex = randomInt(0, availableTypes.length - 1);
      const questionType = availableTypes[typeIndex];

      let question = null;

      switch (questionType) {
        case QUESTION_TYPE_MST_PRIM:
          question = this._generatePrimQuestion(minVertices, maxVertices, minWeight, maxWeight);
          break;
        case QUESTION_TYPE_MST_KRUSKAL:
          question = this._generateKruskalQuestion(minVertices, maxVertices, minWeight, maxWeight);
          break;
        case QUESTION_TYPE_MST_COST:
          question = this._generateCostQuestion(minVertices, maxVertices, minWeight, maxWeight);
          break;
        case QUESTION_TYPE_MST_EDGE_COUNT:
          question = this._generateEdgeCountQuestion(minVertices, maxVertices, minWeight, maxWeight);
          break;
      }

      if (question) {
        questions.push(question);
      }
    }

    return questions;
  }

  /**
   * Generate Prim's algorithm question
   * @private
   */
  _generatePrimQuestion(minVertices, maxVertices, minWeight, maxWeight) {
    const numVertices = randomInt(minVertices, maxVertices);
    const mst = this._generateRandomMST(numVertices, minWeight, maxWeight);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_MST_PRIM);
    question.setQuestionText(`Apply Prim's algorithm to find MST starting from vertex 0`);
    question.setData({
      vertices: Array.from({ length: numVertices }, (_, i) => i),
      edges: mst.getAllEdges(),
      algorithm: 'Prim'
    });

    const primMST = mst.prim(0);
    const mstEdges = primMST.map(triple => [triple.first, triple.second]);
    mstEdges.sort((a, b) => a[0] - b[0]);

    question.setAnswerType(QUESTION_ANSWER_TYPE_ARRAY);
    question.setAnswer(mstEdges);

    return question;
  }

  /**
   * Generate Kruskal's algorithm question
   * @private
   */
  _generateKruskalQuestion(minVertices, maxVertices, minWeight, maxWeight) {
    const numVertices = randomInt(minVertices, maxVertices);
    const mst = this._generateRandomMST(numVertices, minWeight, maxWeight);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_MST_KRUSKAL);
    question.setQuestionText(`Apply Kruskal's algorithm to find MST`);
    question.setData({
      vertices: Array.from({ length: numVertices }, (_, i) => i),
      edges: mst.getAllEdges(),
      algorithm: 'Kruskal'
    });

    const kruskalMST = mst.kruskal();
    const mstEdges = kruskalMST.map(triple => [triple.first, triple.second]);
    mstEdges.sort((a, b) => a[0] - b[0]);

    question.setAnswerType(QUESTION_ANSWER_TYPE_ARRAY);
    question.setAnswer(mstEdges);

    return question;
  }

  /**
   * Generate MST cost question
   * @private
   */
  _generateCostQuestion(minVertices, maxVertices, minWeight, maxWeight) {
    const numVertices = randomInt(minVertices, maxVertices);
    const mst = this._generateRandomMST(numVertices, minWeight, maxWeight);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_MST_COST);
    question.setQuestionText(`Find the total cost of the MST`);
    question.setData({
      vertices: Array.from({ length: numVertices }, (_, i) => i),
      edges: mst.getAllEdges()
    });

    const primMST = mst.prim(0);
    let totalCost = 0;

    for (const triple of primMST) {
      totalCost += triple.second;
    }

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(totalCost);

    return question;
  }

  /**
   * Generate edge count question
   * @private
   */
  _generateEdgeCountQuestion(minVertices, maxVertices, minWeight, maxWeight) {
    const numVertices = randomInt(minVertices, maxVertices);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_MST_EDGE_COUNT);
    question.setQuestionText(`For a graph with ${numVertices} vertices, how many edges must an MST contain?`);
    question.setData({
      vertexCount: numVertices
    });

    const expectedAnswer = numVertices - 1;

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(expectedAnswer);

    return question;
  }

  /**
   * Generate random MST
   * @private
   */
  _generateRandomMST(numVertices, minWeight, maxWeight) {
    const mst = new MinimumSpanningTree();

    // Add vertices
    for (let i = 0; i < numVertices; i++) {
      mst.addVertex(i);
    }

    // Ensure all vertices are connected
    for (let i = 0; i < numVertices - 1; i++) {
      const weight = randomInt(minWeight, maxWeight);
      mst.addEdge(i, i + 1, weight);
    }

    // Add random edges
    const edgeCount = numVertices + randomInt(0, numVertices);

    for (let i = 0; i < edgeCount; i++) {
      const u = randomInt(0, numVertices - 1);
      const v = randomInt(0, numVertices - 1);

      if (u !== v) {
        const weight = randomInt(minWeight, maxWeight);
        mst.addEdge(u, v, weight);
      }
    }

    return mst;
  }

  /**
   * Get all available question types
   * @private
   */
  _getAllQuestionTypes() {
    return [
      QUESTION_TYPE_MST_PRIM,
      QUESTION_TYPE_MST_KRUSKAL,
      QUESTION_TYPE_MST_COST,
      QUESTION_TYPE_MST_EDGE_COUNT
    ];
  }

  /**
   * Generate single question by type
   * @param {string} questionType Question type constant
   * @param {Object} options Generation options
   * @returns {QuestionObject} Generated question
   */
  generateByType(questionType, options = {}) {
    const {
      minVertices = 4,
      maxVertices = 8,
      minWeight = 1,
      maxWeight = 50
    } = options;

    switch (questionType) {
      case QUESTION_TYPE_MST_PRIM:
        return this._generatePrimQuestion(minVertices, maxVertices, minWeight, maxWeight);
      case QUESTION_TYPE_MST_KRUSKAL:
        return this._generateKruskalQuestion(minVertices, maxVertices, minWeight, maxWeight);
      case QUESTION_TYPE_MST_COST:
        return this._generateCostQuestion(minVertices, maxVertices, minWeight, maxWeight);
      case QUESTION_TYPE_MST_EDGE_COUNT:
        return this._generateEdgeCountQuestion(minVertices, maxVertices, minWeight, maxWeight);
      default:
        return null;
    }
  }
}
