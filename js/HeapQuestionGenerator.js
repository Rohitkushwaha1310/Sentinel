/**
 * Heap Question Generator
 * Converted from HeapQuestionGenerator.php to JavaScript ES6 class
 * Generates random heap-related questions for quiz/test mode
 */

import { QuestionObject } from './QuestionObject.js';
import { Heap } from './Heap.js';
import {
  QUESTION_TOPIC_HEAP,
  QUESTION_TYPE_HEAP_INSERT,
  QUESTION_TYPE_HEAP_EXTRACT,
  QUESTION_TYPE_HEAP_HEAPIFY,
  QUESTION_TYPE_HEAP_PARENT,
  QUESTION_TYPE_HEAP_CHILD,
  QUESTION_TYPE_HEAP_BUILD,
  QUESTION_ANSWER_TYPE_ARRAY,
  QUESTION_ANSWER_TYPE_NUMBER,
  HEAP_MIN,
  HEAP_MAX
} from './constants.js';
import { randomInt, shuffle, unique } from './Misc.js';

/**
 * Heap Question Generator class
 */
export class HeapQuestionGenerator {
  constructor() {
    this.questionTopic = QUESTION_TOPIC_HEAP;
  }

  /**
   * Generate random heap questions
   * @param {Object} options Generation options
   * @returns {QuestionObject[]} Array of generated questions
   */
  generateQuestions(options = {}) {
    const {
      count = 10,
      minValue = 1,
      maxValue = 100,
      heapSize = 10,
      heapType = HEAP_MIN,
      questionTypes = null
    } = options;

    const questions = [];
    const availableTypes = questionTypes || this._getAllQuestionTypes();

    for (let i = 0; i < count; i++) {
      const typeIndex = randomInt(0, availableTypes.length - 1);
      const questionType = availableTypes[typeIndex];

      let question = null;

      switch (questionType) {
        case QUESTION_TYPE_HEAP_INSERT:
          question = this._generateInsertQuestion(minValue, maxValue, heapSize, heapType);
          break;
        case QUESTION_TYPE_HEAP_EXTRACT:
          question = this._generateExtractQuestion(minValue, maxValue, heapSize, heapType);
          break;
        case QUESTION_TYPE_HEAP_HEAPIFY:
          question = this._generateHeapifyQuestion(minValue, maxValue, heapSize, heapType);
          break;
        case QUESTION_TYPE_HEAP_PARENT:
          question = this._generateParentQuestion(minValue, maxValue, heapSize, heapType);
          break;
        case QUESTION_TYPE_HEAP_CHILD:
          question = this._generateChildQuestion(minValue, maxValue, heapSize, heapType);
          break;
        case QUESTION_TYPE_HEAP_BUILD:
          question = this._generateBuildQuestion(minValue, maxValue, heapSize, heapType);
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
  _generateInsertQuestion(minValue, maxValue, heapSize, heapType) {
    const heap = this._generateRandomHeap(minValue, maxValue, heapSize, heapType);
    const insertValue = randomInt(minValue, maxValue);
    const originalArray = [...heap.array];

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_HEAP_INSERT);
    question.setQuestionText(`Insert ${insertValue} into the ${heapType === HEAP_MIN ? 'min' : 'max'} heap [${originalArray.join(', ')}]`);
    question.setData({
      values: originalArray,
      insertValue: insertValue,
      heapType: heapType,
      heapState: this._getHeapState(heap)
    });

    heap.insert(insertValue);
    const expectedAnswer = [...heap.array];

    question.setAnswerType(QUESTION_ANSWER_TYPE_ARRAY);
    question.setAnswer(expectedAnswer);

    return question;
  }

  /**
   * Generate extract question
   * @private
   */
  _generateExtractQuestion(minValue, maxValue, heapSize, heapType) {
    const heap = this._generateRandomHeap(minValue, maxValue, heapSize, heapType);
    const originalArray = [...heap.array];

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_HEAP_EXTRACT);
    question.setQuestionText(`Extract root from the ${heapType === HEAP_MIN ? 'min' : 'max'} heap [${originalArray.join(', ')}]`);
    question.setData({
      values: originalArray,
      heapType: heapType,
      heapState: this._getHeapState(heap)
    });

    const extractedValue = heap.extract();
    const expectedAnswer = [...heap.array];

    question.setAnswerType(QUESTION_ANSWER_TYPE_ARRAY);
    question.setAnswer(expectedAnswer);

    return question;
  }

  /**
   * Generate heapify question
   * @private
   */
  _generateHeapifyQuestion(minValue, maxValue, heapSize, heapType) {
    const count = randomInt(Math.max(3, heapSize - 5), heapSize);
    const values = unique(
      Array.from({ length: count }, () => randomInt(minValue, maxValue))
    );

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_HEAP_HEAPIFY);
    question.setQuestionText(`Build a ${heapType === HEAP_MIN ? 'min' : 'max'} heap from the array [${values.join(', ')}]`);
    question.setData({
      values: [...values]
    });

    const heap = new Heap(heapType);
    heap.buildHeap(values);
    const expectedAnswer = [...heap.array];

    question.setAnswerType(QUESTION_ANSWER_TYPE_ARRAY);
    question.setAnswer(expectedAnswer);

    return question;
  }

  /**
   * Generate parent question
   * @private
   */
  _generateParentQuestion(minValue, maxValue, heapSize, heapType) {
    const heap = this._generateRandomHeap(minValue, maxValue, heapSize, heapType);
    const array = [...heap.array];

    // Pick a random non-root index
    const childIndex = randomInt(1, Math.max(1, array.length - 1));
    const parentIndex = Math.floor((childIndex - 1) / 2);

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_HEAP_PARENT);
    question.setQuestionText(`In the heap [${array.join(', ')}], what is the parent of the element at index ${childIndex}?`);
    question.setData({
      values: [...array],
      childIndex: childIndex,
      parentIndex: parentIndex,
      heapType: heapType
    });

    const expectedAnswer = parentIndex >= 0 ? array[parentIndex] : null;

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(expectedAnswer);

    return question;
  }

  /**
   * Generate child question
   * @private
   */
  _generateChildQuestion(minValue, maxValue, heapSize, heapType) {
    const heap = this._generateRandomHeap(minValue, maxValue, heapSize, heapType);
    const array = [...heap.array];

    // Pick a random parent index
    const parentIndex = randomInt(0, Math.floor((array.length - 2) / 2));
    const childChoices = [
      2 * parentIndex + 1,
      2 * parentIndex + 2
    ].filter(i => i < array.length);

    const childIndex = childChoices[randomInt(0, childChoices.length - 1)];

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_HEAP_CHILD);
    question.setQuestionText(`In the heap [${array.join(', ')}], what is the left child of the element at index ${parentIndex}?`);
    question.setData({
      values: [...array],
      parentIndex: parentIndex,
      childIndex: childIndex,
      heapType: heapType
    });

    const expectedAnswer = array[childIndex];

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(expectedAnswer);

    return question;
  }

  /**
   * Generate build question
   * @private
   */
  _generateBuildQuestion(minValue, maxValue, heapSize, heapType) {
    const count = randomInt(5, heapSize);
    const values = unique(
      Array.from({ length: count }, () => randomInt(minValue, maxValue))
    );

    const question = new QuestionObject();
    question.setTopic(this.questionTopic);
    question.setType(QUESTION_TYPE_HEAP_BUILD);
    question.setQuestionText(`Build a ${heapType === HEAP_MIN ? 'min' : 'max'} heap by inserting [${values.join(', ')}]. What is the root?`);
    question.setData({
      values: [...values],
      heapType: heapType
    });

    const heap = new Heap(heapType);
    for (const value of values) {
      heap.insert(value);
    }

    const root = heap.getRoot();

    question.setAnswerType(QUESTION_ANSWER_TYPE_NUMBER);
    question.setAnswer(root);

    return question;
  }

  /**
   * Generate random heap
   * @private
   */
  _generateRandomHeap(minValue, maxValue, heapSize, heapType) {
    const count = randomInt(Math.max(3, heapSize - 5), heapSize);
    const values = unique(
      Array.from({ length: count }, () => randomInt(minValue, maxValue))
    );

    const heap = new Heap(heapType);
    for (const value of values) {
      heap.insert(value);
    }

    return heap;
  }

  /**
   * Get heap state for visualization
   * @private
   */
  _getHeapState(heap) {
    const state = { nodes: {}, edges: [] };
    const array = heap.array;

    // Create nodes
    for (let i = 0; i < array.length; i++) {
      state.nodes[i] = {
        value: array[i],
        index: i,
        level: Math.floor(Math.log2(i + 1))
      };
    }

    // Create edges (parent-child relationships)
    for (let i = 0; i < array.length; i++) {
      const leftChild = 2 * i + 1;
      const rightChild = 2 * i + 2;

      if (leftChild < array.length) {
        state.edges.push({ from: i, to: leftChild });
      }

      if (rightChild < array.length) {
        state.edges.push({ from: i, to: rightChild });
      }
    }

    return state;
  }

  /**
   * Get all available question types
   * @private
   */
  _getAllQuestionTypes() {
    return [
      QUESTION_TYPE_HEAP_INSERT,
      QUESTION_TYPE_HEAP_EXTRACT,
      QUESTION_TYPE_HEAP_HEAPIFY,
      QUESTION_TYPE_HEAP_PARENT,
      QUESTION_TYPE_HEAP_CHILD,
      QUESTION_TYPE_HEAP_BUILD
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
      minValue = 1,
      maxValue = 100,
      heapSize = 10,
      heapType = HEAP_MIN
    } = options;

    switch (questionType) {
      case QUESTION_TYPE_HEAP_INSERT:
        return this._generateInsertQuestion(minValue, maxValue, heapSize, heapType);
      case QUESTION_TYPE_HEAP_EXTRACT:
        return this._generateExtractQuestion(minValue, maxValue, heapSize, heapType);
      case QUESTION_TYPE_HEAP_HEAPIFY:
        return this._generateHeapifyQuestion(minValue, maxValue, heapSize, heapType);
      case QUESTION_TYPE_HEAP_PARENT:
        return this._generateParentQuestion(minValue, maxValue, heapSize, heapType);
      case QUESTION_TYPE_HEAP_CHILD:
        return this._generateChildQuestion(minValue, maxValue, heapSize, heapType);
      case QUESTION_TYPE_HEAP_BUILD:
        return this._generateBuildQuestion(minValue, maxValue, heapSize, heapType);
      default:
        return null;
    }
  }
}
