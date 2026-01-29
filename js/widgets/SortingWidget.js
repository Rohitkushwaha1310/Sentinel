/**
 * Sorting Widget - Visualization for sorting algorithms
 */

import SortingAlgorithms from './Sorting.js';

export class SortingWidget {
	constructor(container) {
		this.container = container;
		this.sorting = new SortingAlgorithms();
		this.visualization = null;
		this.animationSpeed = 50; // ms per step
		this.isRunning = false;
		this.isPaused = false;
		this.sortedIndices = new Set();
		this.currentComparingIndices = [];
		this.currentStep = 0;
		this.sortSteps = [];
		this.algorithmInfo = {};

		this.init();
	}

	init() {
		this.createVisualization();
		this.attachEventListeners();
	}

	createVisualization() {
		// Create SVG container
		const svg = d3
			.select(this.container)
			.append('svg')
			.attr('width', '100%')
			.attr('height', '100%')
			.attr('viewBox', '0 0 1200 600')
			.attr('preserveAspectRatio', 'xMidYMid meet');

		// Create bars container
		svg.append('g')
			.attr('class', 'bars-group')
			.attr('transform', 'translate(50, 50)');

		// Create axis
		svg.append('line')
			.attr('x1', 50)
			.attr('y1', 550)
			.attr('x2', 1150)
			.attr('y2', 550)
			.attr('stroke', '#334155')
			.attr('stroke-width', 2);

		this.visualization = svg;
	}

	updateVisualization(array, state = {}) {
		const width = 1100;
		const height = 500;
		const barWidth = width / array.length;
		const maxValue = Math.max(...array);

		const barsGroup = this.visualization.select('.bars-group');

		// Bind data
		let bars = barsGroup.selectAll('rect').data(array);

		// Remove old bars
		bars.exit().remove();

		// Update existing bars
		bars
			.attr('x', (d, i) => i * barWidth)
			.attr('y', (d) => height - (d / maxValue) * height)
			.attr('width', barWidth - 2)
			.attr('height', (d) => (d / maxValue) * height)
			.attr('fill', (d, i) => this.getBarColor(i, state))
			.attr('rx', 3);

		// Add new bars
		bars
			.enter()
			.append('rect')
			.attr('x', (d, i) => i * barWidth)
			.attr('y', (d) => height - (d / maxValue) * height)
			.attr('width', barWidth - 2)
			.attr('height', (d) => (d / maxValue) * height)
			.attr('fill', (d, i) => this.getBarColor(i, state))
			.attr('rx', 3)
			.attr('class', 'sorting-bar')
			.style('transition', 'all 0.3s ease');

		// Add value labels - ALWAYS visible
		let texts = barsGroup.selectAll('text').data(array);

		// Remove old text elements
		texts.exit().remove();

		// Update existing text
		texts
			.attr('x', (d, i) => i * barWidth + barWidth / 2)
			.attr('y', (d) => height - (d / maxValue) * height + 12)
			.attr('text-anchor', 'middle')
			.attr('dominant-baseline', 'middle')
			.attr('fill', '#000000')
			.attr('font-size', '12px')
			.attr('font-weight', 'bold')
			.attr('font-family', 'Arial, sans-serif')
			.attr('pointer-events', 'none')
			.text((d) => d);

		// Add new text
		texts
			.enter()
			.append('text')
			.attr('x', (d, i) => i * barWidth + barWidth / 2)
			.attr('y', (d) => height - (d / maxValue) * height + 12)
			.attr('text-anchor', 'middle')
			.attr('dominant-baseline', 'middle')
			.attr('fill', '#000000')
			.attr('font-size', '12px')
			.attr('font-weight', 'bold')
			.attr('font-family', 'Arial, sans-serif')
			.attr('pointer-events', 'none')
			.text((d) => d);
	}

	getBarColor(index, state) {
		if (this.sortedIndices.has(index)) {
			return '#22c55e'; // Green - sorted
		}

		if (state.pivotIndices && state.pivotIndices.includes(index)) {
			return '#eab308'; // Yellow - pivot
		}

		if (this.currentComparingIndices.includes(index)) {
			return '#ef4444'; // Red - comparing
		}

		return '#7c3aed'; // Purple - unsorted
	}

	async runSorting(array, algorithm) {
		if (this.isRunning) return;

		this.isRunning = true;
		this.isPaused = false;
		this.sortedIndices.clear();
		this.currentComparingIndices = [];
		this.currentStep = 0;

		try {
			// Validate input
			const validArray = this.sorting.validateArray(array);

			// Get sorting result
			const result = this.sorting[algorithm](validArray);
			this.sortSteps = result.steps;
			this.algorithmInfo = result;

			// Update status
			this.updateStatus(`Running ${result.algorithm_name}...`, 'sorting');

			// Animate steps
			for (const step of this.sortSteps) {
				if (!this.isRunning) break;

				while (this.isPaused) {
					await this.sleep(100);
				}

				await this.animateStep(step);
				this.currentStep++;
			}

			// Mark all as sorted
			this.sortedIndices = new Set(
				Array.from({ length: validArray.length }, (_, i) => i)
			);
			this.updateVisualization(validArray);
			this.updateStatus(
				`Sorted! Comparisons: ${result.comparisons}, Swaps: ${result.swaps}`,
				'sorted'
			);

			this.updateMetrics(result);
		} catch (error) {
			this.updateStatus(`Error: ${error.message}`, 'error');
		} finally {
			this.isRunning = false;
		}
	}

	async animateStep(step) {
		await this.sleep(this.animationSpeed);

		switch (step.type) {
			case 'compare':
				this.currentComparingIndices = step.indices;
				this.updateVisualization(this.sorting.array, step);
				break;

			case 'swap':
				this.currentComparingIndices = [];
				this.updateVisualization(step.array, step);
				break;

			case 'sorted':
				if (step.sortedIndex !== undefined) {
					this.sortedIndices.add(step.sortedIndex);
				}
				if (step.sortedIndices !== undefined) {
					step.sortedIndices.forEach((idx) => this.sortedIndices.add(idx));
				}
				this.currentComparingIndices = [];
				this.updateVisualization(this.sorting.array, step);
				break;

			case 'highlight':
				this.currentComparingIndices = step.indices;
				this.updateVisualization(this.sorting.array, step);
				break;

			case 'shift':
			case 'merge':
			case 'pivot':
				this.updateVisualization(step.array || this.sorting.array, step);
				break;
		}
	}

	updateStatus(message, state) {
		let statusDiv = d3.select('#sort-status');

		if (statusDiv.empty()) {
			statusDiv = d3
				.select('body')
				.append('div')
				.attr('id', 'sort-status');
		}

		statusDiv
			.attr('class', `sorting-status ${state}`)
			.text(message);
	}

	updateMetrics(result) {
		const metricsDiv = d3.select('#sorting-metrics');

		const html = `
			<div id="sorting-info-title">${result.algorithm_name}</div>
			<div id="sorting-info-content">
				<div class="comparison-item">
					<span class="comparison-label">Comparisons:</span>
					<span class="comparison-value">${result.comparisons}</span>
				</div>
				<div class="comparison-item">
					<span class="comparison-label">Swaps:</span>
					<span class="comparison-value">${result.swaps}</span>
				</div>
				<div class="comparison-item">
					<span class="comparison-label">Time:</span>
					<span class="comparison-value">${result.time_complexity}</span>
				</div>
				<div class="comparison-item">
					<span class="comparison-label">Space:</span>
					<span class="comparison-value">${result.space_complexity}</span>
				</div>
			</div>
		`;

		metricsDiv.html(html);
	}

	setSpeed(speed) {
		this.animationSpeed = 100 - speed; // Inverse for better UX
	}

	pause() {
		this.isPaused = true;
		this.updateStatus('Paused', 'sorting');
	}

	resume() {
		this.isPaused = false;
		this.updateStatus('Running...', 'sorting');
	}

	stop() {
		this.isRunning = false;
		this.isPaused = false;
		this.sortedIndices.clear();
		this.currentComparingIndices = [];
		this.currentStep = 0;
		this.updateStatus('Stopped', 'idle');
	}

	reset() {
		this.stop();
		this.sortedIndices.clear();
		const emptyArray = Array.from(
			{ length: 20 },
			() => Math.floor(Math.random() * 100) + 1
		);
		this.updateVisualization(emptyArray);
		this.updateStatus('Ready', 'idle');
	}

	sleep(ms) {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

	attachEventListeners() {
		// Speed control
		const speedSlider = document.getElementById('speed-slider');
		if (speedSlider) {
			speedSlider.addEventListener('input', (e) => {
				this.setSpeed(parseInt(e.target.value));
			});
		}
	}
}

export default SortingWidget;
