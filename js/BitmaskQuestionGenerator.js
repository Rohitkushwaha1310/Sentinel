/**
 * Bitmask Question Generator
 * Converted from BitmaskQuestionGenerator.php to JavaScript ES6 class
 * Generates random bitmask/bit manipulation-related questions for quiz/test mode
 */

import { QuestionObject } from './QuestionObject.js';
import {
  QUESTION_TOPIC_BITMASK,
  QUESTION_TYPE_BITMASK_SET_BIT,
  QUESTION_TYPE_BITMASK_CLEAR_BIT,
  QUESTION_TYPE_BITMASK_CHECK_BIT,
  QUESTION_TYPE_BITMASK_TOGGLE_BIT,
  QUESTION_TYPE_BITMASK_COUNT_BITS,
  QUESTION_TYPE_BITMASK_OPERATION,
  QUESTION_ANSWER_TYPE_BOOLEAN,
  QUESTION_ANSWER_TYPE_NUMBER
} from './constants.js';
import { randomInt } from './Misc.js';

/**
 * Bitmask Question Generator class
 */
export class BitmaskQuestionGenerator {
  constructor() {
    this.questionTopic = QUESTION_TOPIC_BITMASK;
  }

  /**
   * Generate random bitmask questions
   * @param {Object} options Generation options
   * @returns {QuestionObject[]} Array of generated questions
   */
  generateQuestions(options = {}) {
    const {
      count = 10,
      bitSize = 16,
      questionTypes = null
    } = options;

    const questions = [];
    const availableTypes = questionTypes || this._getAllQuestionTypes();

    for (let i = 0; i < count; i++) {
      const typeIndex = randomInt(0, availableTypes.length - 1);
      const questionType = availableTypes[typeIndex];

      let question = null;

      switch (questionType) {
        case QUESTION_TYPE_BITMASK_SET_BIT:
          question = this._generateSetBitQuestion(bitSize);
          break;
        case QUESTION_TYPE_BITMASK_CLEAR_BIT:
          question = this._generateClearBitQuestion(bitSize);
          break;
        case QUESTION_TYPE_BITMASK_CHECK_BIT:
          question = this._generateCheckBitQuestion(bitSize);
          break;
        case QUESTION_TYPE_BITMASK_TOGGLE_BIT:
          question = this._generateToggleBitQuestion(bitSize);
          break;
        case QUESTION_TYPE_BITMASK_COUNT_BITS:
          question = this._generateCountBitsQuestion(bitSize);
          break;
        case QUESTION_TYPE_BITMASK_OPERATION:
          question = this._generateBitwiseOperationQuestion(bitSize);
          break;
      }

      if (question) {
        questions.push(question);
      }
    }

    return questions;
  }

  /**
   * Generate set bit question
   * @private
   */
  _generateSetBitQuestion(bitSize) {
    const mask = randomInt(0, Math.pow(2, Math.min(bitSize, 31)) - 1);
    const bitPos = randomInt(0, bitSize - 1);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BITMASK_SET_BIT);
    question.setQuestionText(`Set bit at position ${bitPos} in number ${mask} (binary: ${mask.toString(2)}). What is the result?`);
    question.setData({
      mask: mask,
      bitPos: bitPos,
      operation: 'setBit'
    });

    const result = mask | (1 << bitPos);

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(result);

    return question;
  }

  /**
   * Generate clear bit question
   * @private
   */
  _generateClearBitQuestion(bitSize) {
    const mask = randomInt(0, Math.pow(2, Math.min(bitSize, 31)) - 1);
    const bitPos = randomInt(0, bitSize - 1);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BITMASK_CLEAR_BIT);
    question.setQuestionText(`Clear bit at position ${bitPos} in number ${mask} (binary: ${mask.toString(2)}). What is the result?`);
    question.setData({
      mask: mask,
      bitPos: bitPos,
      operation: 'clearBit'
    });

    const result = mask & ~(1 << bitPos);

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(result);

    return question;
  }

  /**
   * Generate check bit question
   * @private
   */
  _generateCheckBitQuestion(bitSize) {
    const mask = randomInt(0, Math.pow(2, Math.min(bitSize, 31)) - 1);
    const bitPos = randomInt(0, bitSize - 1);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BITMASK_CHECK_BIT);
    question.setQuestionText(`Is bit at position ${bitPos} set in number ${mask} (binary: ${mask.toString(2)})?`);
    question.setData({
      mask: mask,
      bitPos: bitPos,
      operation: 'checkBit'
    });

    const result = ((mask >> bitPos) & 1) === 1;

    question.setAnswerType(QUESTION_ANSWER_TYPE_BOOLEAN);
    question.setAnswer(result);

    return question;
  }

  /**
   * Generate toggle bit question
   * @private
   */
  _generateToggleBitQuestion(bitSize) {
    const mask = randomInt(0, Math.pow(2, Math.min(bitSize, 31)) - 1);
    const bitPos = randomInt(0, bitSize - 1);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BITMASK_TOGGLE_BIT);
    question.setQuestionText(`Toggle bit at position ${bitPos} in number ${mask} (binary: ${mask.toString(2)}). What is the result?`);
    question.setData({
      mask: mask,
      bitPos: bitPos,
      operation: 'toggleBit'
    });

    const result = mask ^ (1 << bitPos);

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(result);

    return question;
  }

  /**
   * Generate count bits question
   * @private
   */
  _generateCountBitsQuestion(bitSize) {
    const mask = randomInt(0, Math.pow(2, Math.min(bitSize, 31)) - 1);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BITMASK_COUNT_BITS);
    question.setQuestionText(`Count the number of set bits in ${mask} (binary: ${mask.toString(2)})`);
    question.setData({
      mask: mask,
      operation: 'countBits'
    });

    const result = this._countSetBits(mask);

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(result);

    return question;
  }

  /**
   * Generate bitwise operation question
   * @private
   */
  _generateBitwiseOperationQuestion(bitSize) {
    const a = randomInt(0, Math.pow(2, Math.min(bitSize, 31)) - 1);
    const b = randomInt(0, Math.pow(2, Math.min(bitSize, 31)) - 1);
    const operations = ['AND', 'OR', 'XOR'];
    const op = operations[randomInt(0, operations.length - 1)];

    let result;
    let symbol;

    switch (op) {
      case 'AND':
        result = a & b;
        symbol = '&';
        break;
      case 'OR':
        result = a | b;
        symbol = '|';
        break;
      case 'XOR':
        result = a ^ b;
        symbol = '^';
        break;
    }

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_BITMASK_OPERATION);
    question.setQuestionText(`${a} ${op} ${b} = ? (${a.toString(2)} ${symbol} ${b.toString(2)})`);
    question.setData({
      a: a,
      b: b,
      operation: op,
      aBinary: a.toString(2),
      bBinary: b.toString(2)
    });

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(result);

    return question;
  }

  /**
   * Count set bits using Brian Kernighan's algorithm
   * @private
   */
  _countSetBits(n) {
    let count = 0;
    while (n) {
      n &= n - 1;
      count++;
    }
    return count;
  }

  /**
   * Get all available question types
   * @private
   */
  _getAllQuestionTypes() {
    return [
      QUESTION_TYPE_BITMASK_SET_BIT,
      QUESTION_TYPE_BITMASK_CLEAR_BIT,
      QUESTION_TYPE_BITMASK_CHECK_BIT,
      QUESTION_TYPE_BITMASK_TOGGLE_BIT,
      QUESTION_TYPE_BITMASK_COUNT_BITS,
      QUESTION_TYPE_BITMASK_OPERATION
    ];
  }

  /**
   * Generate single question by type
   * @param {string} questionType Question type constant
   * @param {Object} options Generation options
   * @returns {QuestionObject} Generated question
   */
  generateByType(questionType, options = {}) {
    const { bitSize = 16 } = options;

    switch (questionType) {
      case QUESTION_TYPE_BITMASK_SET_BIT:
        return this._generateSetBitQuestion(bitSize);
      case QUESTION_TYPE_BITMASK_CLEAR_BIT:
        return this._generateClearBitQuestion(bitSize);
      case QUESTION_TYPE_BITMASK_CHECK_BIT:
        return this._generateCheckBitQuestion(bitSize);
      case QUESTION_TYPE_BITMASK_TOGGLE_BIT:
        return this._generateToggleBitQuestion(bitSize);
      case QUESTION_TYPE_BITMASK_COUNT_BITS:
        return this._generateCountBitsQuestion(bitSize);
      case QUESTION_TYPE_BITMASK_OPERATION:
        return this._generateBitwiseOperationQuestion(bitSize);
      default:
        return null;
    }
  }
}
