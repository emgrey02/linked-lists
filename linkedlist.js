class Node {
	constructor() {
		this.value = null;
		this.nextNode = null;
	}
}

export class LinkedList {
	constructor() {
		this.list = [];
	}

	/**
	 * Add new node to the end of the list
	 * @param {number} value - value of the new node
	 */
	append = (value) => {
		let newNode = new Node();
		newNode.value = value;

		let length = this.list.length;
		let prevNode = this.list[length - 1];
		if (prevNode) {
			prevNode.nextNode = newNode;
		}
		this.list.push(newNode);
	};

	/**
	 * Add new node to the start of the list
	 * @param {number} value - value of the new node
	 */
	prepend = (value) => {
		let newNode = new Node();
		newNode.value = value;
		let firstNode = this.list[0];
		if (firstNode) {
			newNode.nextNode = firstNode;
		}
		this.list.unshift(newNode);
	};

	/**
	 * Returns total number of nodes in the list
	 */
	size = () => {
		return this.list.length;
	};

	/**
	 * Returns the first node in the list
	 */
	head = () => {
		return this.list[0];
	};

	/**
	 * Returns the last node in the list
	 */
	tail = () => {
		return this.list[this.list.length - 1];
	};

	/**
	 * Returns the node at the given index
	 * @param {number} index - index of item in linked list
	 * @return {Node} - node of class Node
	 */
	at = (index) => {
		return this.list[index];
	};

	/**
	 * Removes the last element in the list
	 */
	pop = () => {
		this.list.pop();
		lastNode = this.list[this.list.length - 1];
		lastNode.nextNode = null;
	};

	/**
	 * Returns true if a certain value is in the list
	 * @param {number} value - the node's value to search for
	 * @return {boolean} - true if found, false if not
	 */

	contains = (value) => {
		for (let i = 0; i < this.list.length; i++) {
			currentNode = this.list[i];
			if (currentNode.value == value) {
				return true;
			}
		}
		return false;
	};

	/**
	 * Finds index of node that contains a certain value
	 * @param {number} value - the node's value to search for
	 * @return {null | number} - return index if found, null if not found
	 */

	find = (value) => {
		for (let i = 0; i < this.list.length; i++) {
			currentNode = this.list[i];
			if (currentNode.value == value) {
				return i;
			}
		}
		return null;
	};

	/**
	 * Represents linked list as strings
	 */
	toString = () => {
		let string = '';
		for (let i = 0; i < this.list.length; i++) {
			string += `( ${this.list[i].value} ) -> `;
		}
		return string + 'null';
	};

	/**
	 * Insert a new node into the linked list
	 * @param {number} value - value for new node
	 * @param {index} index - index to insert new node
	 */
	insertAt = (value, index) => {
		let newNode = new Node();
		newNode.value = value;

		this.list.splice(index, 0, newNode);

		let nextNode = this.list[index + 1];
		if (nextNode) {
			newNode.nextNode = nextNode;
		}

		let prevNode = this.list[index - 1];
		if (prevNode) {
			prevNode.nextNode = newNode;
		}
	};

	/**
	 * Removes node at the given index
	 * @param {number} index - index of item in linked list
	 */
	removeAt = (index) => {
		this.list.splice(index, 1);

		let nextNode = this.list[index + 1];

		let prevNode = this.list[index - 1];
		if (prevNode) {
			prevNode.nextNode = nextNode;
		}
	};
}
