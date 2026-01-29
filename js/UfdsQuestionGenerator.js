/**
 * UFDS Question Generator
 * Converted from UfdsQuestionGenerator.php to JavaScript ES6 class
 * Generates random Union-Find Disjoint Set-related questions for quiz/test mode
 */

import { QuestionObject } from './QuestionObject.js';
import { UnionFind } from './UnionFind.js';
import {
  QUESTION_TOPIC_UFDS,
  QUESTION_TYPE_UFDS_FIND,
  QUESTION_TYPE_UFDS_UNION,
  QUESTION_TYPE_UFDS_CONNECTED,
  QUESTION_TYPE_UFDS_SET_COUNT,
  QUESTION_ANSWER_TYPE_BOOLEAN,
  QUESTION_ANSWER_TYPE_NUMBER
} from './constants.js';
import { randomInt } from './Misc.js';

/**
 * UFDS Question Generator class
 */
export class UfdsQuestionGenerator {
  constructor() {
    this.questionTopic = QUESTION_TOPIC_UFDS;
  }

  /**
   * Generate random UFDS questions
   * @param {Object} options Generation options
   * @returns {QuestionObject[]} Array of generated questions
   */
  generateQuestions(options = {}) {
    const {
      count = 10,
      numElements = 10,
      questionTypes = null
    } = options;

    const questions = [];
    const availableTypes = questionTypes || this._getAllQuestionTypes();

    for (let i = 0; i < count; i++) {
      const typeIndex = randomInt(0, availableTypes.length - 1);
      const questionType = availableTypes[typeIndex];

      let question = null;

      switch (questionType) {
        case QUESTION_TYPE_UFDS_FIND:
          question = this._generateFindQuestion(numElements);
          break;
        case QUESTION_TYPE_UFDS_UNION:
          question = this._generateUnionQuestion(numElements);
          break;
        case QUESTION_TYPE_UFDS_CONNECTED:
          question = this._generateConnectedQuestion(numElements);
          break;
        case QUESTION_TYPE_UFDS_SET_COUNT:
          question = this._generateSetCountQuestion(numElements);
          break;
      }

      if (question) {
        questions.push(question);
      }
    }

    return questions;
  }

  /**
   * Generate find question
   * @private
   */
  _generateFindQuestion(numElements) {
    const ufds = this._generateRandomUFDS(numElements);
    const element = randomInt(0, numElements - 1);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_UFDS_FIND);
    question.setQuestionText(`Find the root/representative of element ${element}`);
    question.setData({
      element: element,
      numElements: numElements,
      operations: ufds.operations || []
    });

    const root = ufds.findSet(element);

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(root);

    return question;
  }

  /**
   * Generate union question
   * @private
   */
  _generateUnionQuestion(numElements) {
    const ufds = new UnionFind();
    const operations = [];

    // Initialize
    for (let i = 0; i < numElements; i++) {
      ufds.makeSet(i);
    }

    // Perform some unions
    const numUnions = randomInt(Math.floor(numElements / 2), numElements - 1);

    for (let i = 0; i < numUnions; i++) {
      const u = randomInt(0, numElements - 1);
      const v = randomInt(0, numElements - 1);

      if (u !== v && !ufds.isSameSet(u, v)) {
        ufds.union(u, v);
        operations.push({ type: 'union', u: u, v: v });
      }
    }

    // Pick two elements and perform union
    let u, v;
    do {
      u = randomInt(0, numElements - 1);
      v = randomInt(0, numElements - 1);
    } while (u === v);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_UFDS_UNION);
    question.setQuestionText(`After operations ${JSON.stringify(operations)}, union(${u}, ${v}). How many disjoint sets remain?`);
    question.setData({
      numElements: numElements,
      operations: operations,
      u: u,
      v: v
    });

    ufds.union(u, v);
    const answer = ufds.countSets();

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(answer);

    return question;
  }

  /**
   * Generate connected question
   * @private
   */
  _generateConnectedQuestion(numElements) {
    const ufds = this._generateRandomUFDS(numElements);
    const u = randomInt(0, numElements - 1);
    const v = randomInt(0, numElements - 1);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_UFDS_CONNECTED);
    question.setQuestionText(`Are elements ${u} and ${v} in the same set?`);
    question.setData({
      u: u,
      v: v,
      numElements: numElements,
      operations: ufds.operations || []
    });

    const connected = ufds.isSameSet(u, v);

    question.setAnswerType(QUESTION_ANSWER_TYPE_BOOLEAN);
    question.setAnswer(connected);

    return question;
  }

  /**
   * Generate set count question
   * @private
   */
  _generateSetCountQuestion(numElements) {
    const ufds = this._generateRandomUFDS(numElements);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_UFDS_SET_COUNT);
    question.setQuestionText(`How many disjoint sets are there?`);
    question.setData({
      numElements: numElements,
      operations: ufds.operations || []
    });

    const setCount = ufds.countSets();

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(setCount);

    return question;
  }

  /**
   * Generate random UFDS with some union operations
   * @private
   */
  _generateRandomUFDS(numElements) {
    const ufds = new UnionFind();
    const operations = [];

    // Initialize
    for (let i = 0; i < numElements; i++) {
      ufds.makeSet(i);
    }

    // Perform random unions
    const numUnions = randomInt(Math.max(1, Math.floor(numElements / 3)), Math.floor(2 * numElements / 3));

    for (let i = 0; i < numUnions; i++) {
      const u = randomInt(0, numElements - 1);
      const v = randomInt(0, numElements - 1);

      if (u !== v && !ufds.isSameSet(u, v)) {
        ufds.union(u, v);
        operations.push({ type: 'union', u: u, v: v });
      }
    }

    ufds.operations = operations;
    return ufds;
  }

  /**
   * Get all available question types
   * @private
   */
  _getAllQuestionTypes() {
    return [
      QUESTION_TYPE_UFDS_FIND,
      QUESTION_TYPE_UFDS_UNION,
      QUESTION_TYPE_UFDS_CONNECTED,
      QUESTION_TYPE_UFDS_SET_COUNT
    ];
  }

  /**
   * Generate single question by type
   * @param {string} questionType Question type constant
   * @param {Object} options Generation options
   * @returns {QuestionObject} Generated question
   */
  generateByType(questionType, options = {}) {
    const { numElements = 10 } = options;

    switch (questionType) {
      case QUESTION_TYPE_UFDS_FIND:
        return this._generateFindQuestion(numElements);
      case QUESTION_TYPE_UFDS_UNION:
        return this._generateUnionQuestion(numElements);
      case QUESTION_TYPE_UFDS_CONNECTED:
        return this._generateConnectedQuestion(numElements);
      case QUESTION_TYPE_UFDS_SET_COUNT:
        return this._generateSetCountQuestion(numElements);
      default:
        return null;
    }
  }
}
