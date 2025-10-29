class theNode {
	constructor() {
		this.value = null;
		this.nextNode = null;
	}
}

export class LinkedList {
	constructor() {
		this.list = [];
	}

	// add new node to the end of the list
	append = (value) => {
		let newNode = new theNode();
		newNode.value = value;

		let length = this.list.length;
		let prevNode = this.list[length - 1];
		if (prevNode) {
			prevNode.nextNode = newNode;
		}
		this.list.push(newNode);
	};

	// add new node to the start of the list
	prepend = (value) => {
		let newNode = new theNode();
		newNode.value = value;
		let firstNode = this.list[0];
		if (firstNode) {
			newNode.nextNode = firstNode;
		}
		this.list.unshift(newNode);
	};

	size = () => {
		return this.list.length;
	};

	head = () => {
		return this.list[0];
	};

	tail = () => {
		return this.list[this.list.length - 1];
	};

	at = (index) => {
		return this.list[index];
	};

	pop = () => {
		this.list.pop();
		lastNode = this.list[this.list.length - 1];
		lastNode.nextNode = null;
	};

	contains = (value) => {
		for (let i = 0; i < this.list.length; i++) {
			currentNode = this.list[i];
			if (currentNode.value == value) {
				return true;
			}
		}
		return false;
	};

	find = (value) => {
		for (let i = 0; i < this.list.length; i++) {
			currentNode = this.list[i];
			if (currentNode.value == value) {
				return i;
			}
		}
		return null;
	};

	toString = () => {
		let string = '';
		for (let i = 0; i < this.list.length; i++) {
			string += `( ${this.list[i].value} ) -> `;
		}
		return string + 'null';
	};

	insertAt = (value, index) => {
		let newNode = new theNode();
		newNode.value = value;

		this.list.splice(index, 0, newNode);

		let nextNode = this.list[index + 1];
		newNode.nextNode = nextNode;

		let prevNode = this.list[index - 1];
		prevNode.nextNode = newNode;
	};

	removeAt = (index) => {
		this.list.splice(index, 1);

		let nextNode = this.list[index + 1];

		let prevNode = this.list[index - 1];
		prevNode.nextNode = nextNode;
	};
}
