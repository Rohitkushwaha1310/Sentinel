/**
 * Sorting Actions - Event handlers for sorting algorithms
 */

// Global widget instance
let sortingWidget = null;
let currentAlgorithm = null;

// Initialize widget on page load
document.addEventListener('DOMContentLoaded', () => {
	// Create metrics div if not exists
	if (!document.getElementById('sorting-metrics')) {
		const metricsDiv = document.createElement('div');
		metricsDiv.id = 'sorting-metrics';
		metricsDiv.className = 'panel';
		document.body.appendChild(metricsDiv);
	}

	// Create controls div
	if (!document.getElementById('sorting-controls')) {
		const controlsDiv = document.createElement('div');
		controlsDiv.id = 'sorting-controls';
		controlsDiv.innerHTML = `
			<label for="speed-slider" style="color: #cbd5e1; font-size: 12px;">Speed:</label>
			<input type="range" id="speed-slider" min="1" max="99" value="50" style="width: 100px;">
			<button class="sort-btn" onclick="pauseSorting()">Pause</button>
			<button class="sort-btn" onclick="resumeSorting()">Resume</button>
			<button class="sort-btn reset" onclick="resetSorting()">Reset</button>
		`;
		document.body.appendChild(controlsDiv);
	}

	// Initialize widget
	const vizContainer = document.getElementById('viz');
	if (vizContainer) {
		import('../widgets/SortingWidget.js').then((module) => {
			const SortingWidget = module.default || module.SortingWidget;
			sortingWidget = new SortingWidget(vizContainer);
			sortingWidget.reset();
		});
	}
});

/**
 * Bubble Sort Handlers
 */
function bubbleSort() {
	const input = document.getElementById('bubble-input').value;
	const errDiv = document.getElementById('bubble-sort-err');

	if (!sortingWidget) return;

	try {
		errDiv.textContent = '';
		currentAlgorithm = 'bubbleSort';
		sortingWidget.runSorting(input, 'bubbleSort');
	} catch (error) {
		errDiv.textContent = error.message;
	}
}

function bubbleSortSample() {
	const arr = sortingWidget.sorting.generateRandomArray(20, 100);
	document.getElementById('bubble-input').value = arr.join(',');
}

/**
 * Selection Sort Handlers
 */
function selectionSort() {
	const input = document.getElementById('selection-input').value;
	const errDiv = document.getElementById('selection-sort-err');

	if (!sortingWidget) return;

	try {
		errDiv.textContent = '';
		currentAlgorithm = 'selectionSort';
		sortingWidget.runSorting(input, 'selectionSort');
	} catch (error) {
		errDiv.textContent = error.message;
	}
}

function selectionSortSample() {
	const arr = sortingWidget.sorting.generateRandomArray(20, 100);
	document.getElementById('selection-input').value = arr.join(',');
}

/**
 * Insertion Sort Handlers
 */
function insertionSort() {
	const input = document.getElementById('insertion-input').value;
	const errDiv = document.getElementById('insertion-sort-err');

	if (!sortingWidget) return;

	try {
		errDiv.textContent = '';
		currentAlgorithm = 'insertionSort';
		sortingWidget.runSorting(input, 'insertionSort');
	} catch (error) {
		errDiv.textContent = error.message;
	}
}

function insertionSortSample() {
	const arr = sortingWidget.sorting.generateRandomArray(20, 100);
	document.getElementById('insertion-input').value = arr.join(',');
}

/**
 * Merge Sort Handlers
 */
function mergeSort() {
	const input = document.getElementById('merge-input').value;
	const errDiv = document.getElementById('merge-sort-err');

	if (!sortingWidget) return;

	try {
		errDiv.textContent = '';
		currentAlgorithm = 'mergeSort';
		sortingWidget.runSorting(input, 'mergeSort');
	} catch (error) {
		errDiv.textContent = error.message;
	}
}

function mergeSortSample() {
	const arr = sortingWidget.sorting.generateRandomArray(20, 100);
	document.getElementById('merge-input').value = arr.join(',');
}

/**
 * Quick Sort Handlers
 */
function quickSort() {
	const input = document.getElementById('quick-input').value;
	const errDiv = document.getElementById('quick-sort-err');

	if (!sortingWidget) return;

	try {
		errDiv.textContent = '';
		currentAlgorithm = 'quickSort';
		sortingWidget.runSorting(input, 'quickSort');
	} catch (error) {
		errDiv.textContent = error.message;
	}
}

function quickSortSample() {
	const arr = sortingWidget.sorting.generateRandomArray(20, 100);
	document.getElementById('quick-input').value = arr.join(',');
}

/**
 * Heap Sort Handlers
 */
function heapSort() {
	const input = document.getElementById('heap-sort-input').value;
	const errDiv = document.getElementById('heap-sort-err');

	if (!sortingWidget) return;

	try {
		errDiv.textContent = '';
		currentAlgorithm = 'heapSort';
		sortingWidget.runSorting(input, 'heapSort');
	} catch (error) {
		errDiv.textContent = error.message;
	}
}

function heapSortSample() {
	const arr = sortingWidget.sorting.generateRandomArray(20, 100);
	document.getElementById('heap-sort-input').value = arr.join(',');
}

/**
 * Control Functions
 */
function pauseSorting() {
	if (sortingWidget) {
		sortingWidget.pause();
	}
}

function resumeSorting() {
	if (sortingWidget) {
		sortingWidget.resume();
	}
}

function resetSorting() {
	if (sortingWidget) {
		sortingWidget.reset();
	}
}

/**
 * Stop current sorting
 */
function stopSorting() {
	if (sortingWidget) {
		sortingWidget.stop();
	}
}

/**
 * Set animation speed
 */
function setSortingSpeed(speed) {
	if (sortingWidget) {
		sortingWidget.setSpeed(speed);
	}
}
