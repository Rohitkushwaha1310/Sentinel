/**
 * Sorting Algorithms Module
 * Provides various sorting algorithms with step-by-step visualization
 */

export class SortingAlgorithms {
	constructor() {
		this.array = [];
		this.steps = [];
		this.currentStep = 0;
		this.comparisons = 0;
		this.swaps = 0;
		this.paused = false;
	}

	/**
	 * Bubble Sort - O(n²) time, O(1) space
	 */
	bubbleSort(arr) {
		this.array = [...arr];
		this.steps = [];
		this.comparisons = 0;
		this.swaps = 0;

		const n = this.array.length;

		for (let i = 0; i < n - 1; i++) {
			for (let j = 0; j < n - i - 1; j++) {
				this.comparisons++;

				this.steps.push({
					type: 'compare',
					indices: [j, j + 1],
					comparing: true
				});

				if (this.array[j] > this.array[j + 1]) {
					[this.array[j], this.array[j + 1]] = [this.array[j + 1], this.array[j]];
					this.swaps++;

					this.steps.push({
						type: 'swap',
						indices: [j, j + 1],
						array: [...this.array],
						swaps: this.swaps
					});
				}

				this.steps.push({
					type: 'sorted',
					sortedIndex: n - i - 1
				});
			}
		}

		return {
			steps: this.steps,
			comparisons: this.comparisons,
			swaps: this.swaps,
			time_complexity: 'O(n²)',
			space_complexity: 'O(1)',
			algorithm_name: 'Bubble Sort'
		};
	}

	/**
	 * Selection Sort - O(n²) time, O(1) space
	 */
	selectionSort(arr) {
		this.array = [...arr];
		this.steps = [];
		this.comparisons = 0;
		this.swaps = 0;

		const n = this.array.length;

		for (let i = 0; i < n - 1; i++) {
			let minIndex = i;

			this.steps.push({
				type: 'highlight',
				indices: [i],
				message: `Finding minimum from index ${i}`
			});

			for (let j = i + 1; j < n; j++) {
				this.comparisons++;

				this.steps.push({
					type: 'compare',
					indices: [minIndex, j],
					comparing: true
				});

				if (this.array[j] < this.array[minIndex]) {
					minIndex = j;
				}
			}

			if (minIndex !== i) {
				[this.array[i], this.array[minIndex]] = [this.array[minIndex], this.array[i]];
				this.swaps++;

				this.steps.push({
					type: 'swap',
					indices: [i, minIndex],
					array: [...this.array],
					swaps: this.swaps
				});
			}

			this.steps.push({
				type: 'sorted',
				sortedIndices: Array.from({ length: i + 1 }, (_, idx) => idx)
			});
		}

		return {
			steps: this.steps,
			comparisons: this.comparisons,
			swaps: this.swaps,
			time_complexity: 'O(n²)',
			space_complexity: 'O(1)',
			algorithm_name: 'Selection Sort'
		};
	}

	/**
	 * Insertion Sort - O(n²) average, O(n) best
	 */
	insertionSort(arr) {
		this.array = [...arr];
		this.steps = [];
		this.comparisons = 0;
		this.swaps = 0;

		for (let i = 1; i < this.array.length; i++) {
			const key = this.array[i];
			let j = i - 1;

			this.steps.push({
				type: 'highlight',
				indices: [i],
				message: `Inserting element ${key}`
			});

			while (j >= 0 && this.array[j] > key) {
				this.comparisons++;

				this.steps.push({
					type: 'compare',
					indices: [j, j + 1],
					comparing: true
				});

				this.array[j + 1] = this.array[j];
				this.swaps++;

				this.steps.push({
					type: 'shift',
					indices: [j],
					array: [...this.array]
				});

				j--;
			}

			this.array[j + 1] = key;

			this.steps.push({
				type: 'sorted',
				sortedIndices: Array.from({ length: i + 1 }, (_, idx) => idx)
			});
		}

		return {
			steps: this.steps,
			comparisons: this.comparisons,
			swaps: this.swaps,
			time_complexity: 'O(n²)',
			space_complexity: 'O(1)',
			algorithm_name: 'Insertion Sort'
		};
	}

	/**
	 * Merge Sort - O(n log n) time
	 */
	mergeSort(arr) {
		this.array = [...arr];
		this.steps = [];
		this.comparisons = 0;
		this.swaps = 0;

		const merge = (start, mid, end) => {
			const left = this.array.slice(start, mid + 1);
			const right = this.array.slice(mid + 1, end + 1);
			let i = 0, j = 0, k = start;

			while (i < left.length && j < right.length) {
				this.comparisons++;

				this.steps.push({
					type: 'compare',
					indices: [start + i, mid + 1 + j],
					comparing: true
				});

				if (left[i] <= right[j]) {
					this.array[k++] = left[i++];
				} else {
					this.array[k++] = right[j++];
				}

				this.swaps++;

				this.steps.push({
					type: 'merge',
					indices: [start, end],
					array: [...this.array]
				});
			}

			while (i < left.length) {
				this.array[k++] = left[i++];
				this.steps.push({
					type: 'merge',
					indices: [start, end],
					array: [...this.array]
				});
			}

			while (j < right.length) {
				this.array[k++] = right[j++];
				this.steps.push({
					type: 'merge',
					indices: [start, end],
					array: [...this.array]
				});
			}
		};

		const mergeSortHelper = (start, end) => {
			if (start < end) {
				const mid = Math.floor((start + end) / 2);
				mergeSortHelper(start, mid);
				mergeSortHelper(mid + 1, end);
				merge(start, mid, end);
			}
		};

		mergeSortHelper(0, this.array.length - 1);

		return {
			steps: this.steps,
			comparisons: this.comparisons,
			swaps: this.swaps,
			time_complexity: 'O(n log n)',
			space_complexity: 'O(n)',
			algorithm_name: 'Merge Sort'
		};
	}

	/**
	 * Quick Sort - O(n log n) average, O(n²) worst
	 */
	quickSort(arr) {
		this.array = [...arr];
		this.steps = [];
		this.comparisons = 0;
		this.swaps = 0;

		const partition = (low, high) => {
			const pivot = this.array[high];

			this.steps.push({
				type: 'pivot',
				indices: [high],
				message: `Pivot: ${pivot}`
			});

			let i = low - 1;

			for (let j = low; j < high; j++) {
				this.comparisons++;

				this.steps.push({
					type: 'compare',
					indices: [j, high],
					comparing: true
				});

				if (this.array[j] < pivot) {
					i++;
					[this.array[i], this.array[j]] = [this.array[j], this.array[i]];
					this.swaps++;

					this.steps.push({
						type: 'swap',
						indices: [i, j],
						array: [...this.array],
						swaps: this.swaps
					});
				}
			}

			[this.array[i + 1], this.array[high]] = [this.array[high], this.array[i + 1]];
			this.swaps++;

			this.steps.push({
				type: 'swap',
				indices: [i + 1, high],
				array: [...this.array],
				swaps: this.swaps
			});

			return i + 1;
		};

		const quickSortHelper = (low, high) => {
			if (low < high) {
				const pi = partition(low, high);
				quickSortHelper(low, pi - 1);
				quickSortHelper(pi + 1, high);
			}
		};

		quickSortHelper(0, this.array.length - 1);

		return {
			steps: this.steps,
			comparisons: this.comparisons,
			swaps: this.swaps,
			time_complexity: 'O(n log n)',
			space_complexity: 'O(log n)',
			algorithm_name: 'Quick Sort'
		};
	}

	/**
	 * Heap Sort - O(n log n) time
	 */
	heapSort(arr) {
		this.array = [...arr];
		this.steps = [];
		this.comparisons = 0;
		this.swaps = 0;

		const heapify = (n, i) => {
			let largest = i;
			const left = 2 * i + 1;
			const right = 2 * i + 2;

			if (left < n && this.array[left] > this.array[largest]) {
				largest = left;
			}

			if (right < n && this.array[right] > this.array[largest]) {
				largest = right;
			}

			if (largest !== i) {
				this.comparisons++;

				[this.array[i], this.array[largest]] = [this.array[largest], this.array[i]];
				this.swaps++;

				this.steps.push({
					type: 'swap',
					indices: [i, largest],
					array: [...this.array],
					swaps: this.swaps
				});

				heapify(n, largest);
			}
		};

		const n = this.array.length;

		for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
			heapify(n, i);
		}

		for (let i = n - 1; i > 0; i--) {
			[this.array[0], this.array[i]] = [this.array[i], this.array[0]];
			this.swaps++;

			this.steps.push({
				type: 'swap',
				indices: [0, i],
				array: [...this.array],
				swaps: this.swaps
			});

			heapify(i, 0);

			this.steps.push({
				type: 'sorted',
				sortedIndices: Array.from({ length: n - i }, (_, idx) => i + idx)
			});
		}

		return {
			steps: this.steps,
			comparisons: this.comparisons,
			swaps: this.swaps,
			time_complexity: 'O(n log n)',
			space_complexity: 'O(1)',
			algorithm_name: 'Heap Sort'
		};
	}

	/**
	 * Validate input array
	 */
	validateArray(input) {
		try {
			const arr = input
				.trim()
				.split(',')
				.map(x => {
					const num = parseInt(x.trim(), 10);
					if (isNaN(num)) throw new Error('Invalid number');
					return num;
				});

			if (arr.length === 0) throw new Error('Array cannot be empty');
			if (arr.length > 100) throw new Error('Array too large (max 100)');

			return arr;
		} catch (error) {
			throw new Error(`Invalid input: ${error.message}`);
		}
	}

	/**
	 * Generate random array
	 */
	generateRandomArray(size = 20, maxValue = 100) {
		return Array.from(
			{ length: size },
			() => Math.floor(Math.random() * maxValue) + 1
		);
	}
}

export default SortingAlgorithms;
