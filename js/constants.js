/**
 * DSA Visualization - Constants
 * Converted from Constant.php to JavaScript ES6 module
 * Sync with test/test_mode_constant.js file
 */

// Question Topics
export const QUESTION_TOPIC_BITMASK = "Bitmask";
export const QUESTION_TOPIC_BST = "BST";
export const QUESTION_TOPIC_HEAP = "Heap";
export const QUESTION_TOPIC_UFDS = "UFDS";
export const QUESTION_TOPIC_MST = "MST";
export const QUESTION_TOPIC_SSSP = "SSSP";

// General Question Types - used in several data-structures
export const QUESTION_TYPE_DELETION = "Deletion";
export const QUESTION_TYPE_INSERTION = "Insertion";
export const QUESTION_TYPE_MIN_VALUE = "MinVal";
export const QUESTION_TYPE_MAX_VALUE = "MaxVal";
export const QUESTION_TYPE_K_SMALLEST_VALUE = "KSmallestVal";
export const QUESTION_TYPE_INTERNAL = "Internal";
export const QUESTION_TYPE_LEAVES = "Leaves";
export const QUESTION_TYPE_ROOT = "Root";

// BST-Specific Question Types
export const QUESTION_TYPE_AVL_ROTATION_INSERT = "avlRotationInsert";
export const QUESTION_TYPE_AVL_ROTATION_DELETE = "avlRotationDelete";
export const QUESTION_TYPE_AVL_HEIGHT = "avlHeight";
export const QUESTION_TYPE_HEIGHT = "Height";
export const QUESTION_TYPE_IS_AVL = "isAvl";
export const QUESTION_TYPE_PREDECESSOR = "Predecessor";
export const QUESTION_TYPE_SEARCH = "Search";
export const QUESTION_TYPE_SUCCESSOR = "Successor";
export const QUESTION_TYPE_SWAP = "Swap";
export const QUESTION_TYPE_TRAVERSAL = "Traversal";

// Heap-Specific Question Types
export const QUESTION_TYPE_EXTRACT = "extract";
export const QUESTION_TYPE_HEAPIFY = "heapify";
export const QUESTION_TYPE_HEAP_SORT = "heapSort";
export const QUESTION_TYPE_GREATER_LESS = "greaterLess";
export const QUESTION_TYPE_RELATIONS = "relations";
export const QUESTION_TYPE_IS_HEAP = "isHeap";

// Bitmask-Specific Question Types
export const QUESTION_TYPE_OPERATION = "operation";
export const QUESTION_TYPE_CONVERT = "convert";
export const QUESTION_TYPE_NUMBER_ON = "numberOn";
export const QUESTION_TYPE_LSONE = "LSOne";

// UFDS-Specific Question Types
export const QUESTION_TYPE_FIND_SET_SEQUENCE = "findSetSeq";
export const QUESTION_TYPE_FIND_SET_COMPRESSION = "findSetCompress";
export const QUESTION_TYPE_IS_SAME_SET = "isSameSet";

// MST-Specific Question Types
export const QUESTION_TYPE_PRIM_SEQUENCE = "prim";
export const QUESTION_TYPE_KRUSKAL_SEQUENCE = "kruskal";
export const QUESTION_TYPE_MINIMAX_EDGE = "minimax";

// General Question Sub-Types
export const QUESTION_SUB_TYPE_NONE = "";
export const QUESTION_SUB_TYPE_INSERTION = "insert";
export const QUESTION_SUB_TYPE_DELETION = "delete";

// BST-Specific Sub-Types
export const QUESTION_SUB_TYPE_INORDER_TRAVERSAL = "inorder";
export const QUESTION_SUB_TYPE_POSTORDER_TRAVERSAL = "postorder";
export const QUESTION_SUB_TYPE_PREORDER_TRAVERSAL = "preorder";

// Heap-Specific Sub-Types
export const QUESTION_SUB_TYPE_MAX_HEAP = "max";
export const QUESTION_SUB_TYPE_MIN_HEAP = "min";

// Bitmask-Specific Sub-Types
export const QUESTION_SUB_TYPE_AND = "AND";
export const QUESTION_SUB_TYPE_OR = "OR";
export const QUESTION_SUB_TYPE_XOR = "XOR";
export const QUESTION_SUB_TYPE_BINARY = "binary";
export const QUESTION_SUB_TYPE_DECIMAL = "integer";

// Answer Types
export const ANSWER_TYPE_VERTEX = "vertex";
export const ANSWER_TYPE_VERTEX_MCQ = "vertexMcq";
export const ANSWER_TYPE_EDGE = "edge";
export const ANSWER_TYPE_MCQ = "mcq";
export const ANSWER_TYPE_FILL_BLANKS = "fillBlanks";

// Answer Amount
export const ANSWER_AMT_ONE = 1;
export const ANSWER_AMT_MULTIPLE = 2;

// Modes
export const MODE_GENERATE_SEED = 0;
export const MODE_GENERATE_QUESTIONS = 1;
export const MODE_CHECK_ANSWERS = 2;

// Answer Status
export const UNANSWERED = "unanswered";
export const NO_ANSWER = "noAnswer";

// Edge Types (Sync with graph_library/constant.js)
export const EDGE_TYPE_UDE = 0; // Undirected Edge
export const EDGE_TYPE_DE = 1;  // Directed Edge
export const EDGE_TYPE_BDE = 2; // Bidirectional Directed Edge

// BST Constants
export const BST_HEIGHT_LIMIT = 5;
export const BST_IS_AVL_ANS_VALID = 0;
export const BST_IS_AVL_ANS_INVALID = 1;
export const BST_LINKED_LIST_ASCENDING = true;
export const BST_LINKED_LIST_DESCENDING = false;
export const BST_RANGE_LOWER_BOUND = 1;
export const BST_RANGE_UPPER_BOUND = 99;
export const BST_SWAP_ANS_VALID = 0;
export const BST_SWAP_ANS_INVALID = 1;
export const BST_SIZE_LOWER_BOUND = 3;
export const BST_SIZE_LINKED_LIST_UPPER_BOUND = 5;
export const BST_SIZE_UPPER_BOUND = 10;

// Heap Constants
export const HEAP_RANGE_UPPER_BOUND = 99;
export const HEAP_RANGE_LOWER_BOUND = 1;
export const HEAP_SIZE_UPPER_BOUND = 10;
export const HEAP_SIZE_LOWER_BOUND = 3;
export const HEAP_SWAP_ANS_VALID = 0;
export const HEAP_SWAP_ANS_INVALID = 1;

// Graph Template Types
export const GRAPH_TEMPLATE_TYPE_DIRECTED = 0;
export const GRAPH_TEMPLATE_TYPE_UNDIRECTED = 1;

// Graph Template Presets
export const GRAPH_TEMPLATE_EMPTY = 0;
export const GRAPH_TEMPLATE_K5 = 1;
export const GRAPH_TEMPLATE_TESSELLATION = 2;
export const GRAPH_TEMPLATE_RAIL = 3;
export const GRAPH_TEMPLATE_CP4P10 = 4;
export const GRAPH_TEMPLATE_CP3_4_17 = 5;
export const GRAPH_TEMPLATE_CP3_4_18 = 6;
export const GRAPH_TEMPLATE_CP3_4_19 = 7;

// Special Constants
export const INFINITY = 1000000000;
