import { Node } from './node.js';

export class LinkedList {
  #head = null;
  #tail = null;
  #size = 0;

  get head() {
    return this.#head;
  }

  get tail() {
    return this.#tail;
  }

  get size() {
    return this.#size;
  }

  clear() {
    this.#head = null;
    this.#tail = null;
    this.#size = 0;
  }

  append(value) {
    const node = new Node(value);

    if (this.#head === null) {
      this.#head = node;
      this.#tail = node;
      this.#size++;
      return;
    }

    this.#tail.next = node;
    this.#tail = node;
    this.#size++;
  }

  prepend(value) {
    if (this.#head === null) {
      this.append(value);
      return;
    }

    const node = new Node(value);
    const temp = this.#head;
    this.#head = node;
    node.next = temp;
    this.#size++;
  }

  at(index) {
    if (!Number.isInteger(index) || index < 0) return;
    if (index > this.#size - 1) return;

    let temp = this.#head;
    for (let i = 0; i < index; i++) {
      temp = temp.next;
    }
    return temp.value;
  }

  //pop removes node from the start (the head node) and return its value
  pop() {
    if (this.#head === null) return;

    const temp = this.#head;
    this.#head = temp.next;

    if (this.#tail === temp) {
      this.#tail = null;
    }

    this.#size--;
    return temp.value;
  }

  #findValue(value) {
    let temp = this.#head;
    let index = 0;

    while (temp !== null) {
      const found = Number.isNaN(value)
        ? Number.isNaN(temp.value)
        : temp.value === value;
      if (found) return { node: temp, index };
      index++;
      temp = temp.next;
    }
    return null;
  }

  contains(value) {
    return this.#findValue(value) !== null;
  }

  findIndex(value) {
    const result = this.#findValue(value);
    return result !== null ? result.index : -1;
  }

  #goToIndex(index) {
    let current = null;
    let ahead = this.#head;
    for (let i = 0; i < index; i++) {
      current = ahead;
      ahead = ahead.next;
    }
    return { current, ahead };
  }

  insertAt(index, ...values) {
    if (!Number.isInteger(index) || index < 0) {
      throw new Error(`invalid index value of ${index}`);
    }
    if (values.length === 0) {
      throw new Error('no value specified');
    }
    if (index > this.#size) {
      throw new Error(
        `the given index exceeds the linked list size of ${this.#size}`
      );
    }

    if (index === 0) {
      for (let i = values.length - 1; i >= 0; i--) {
        this.prepend(values[i]);
      }
      return;
    }

    const nodes = values.map((value) => new Node(value));
    for (let i = 0; i < nodes.length - 1; i++) {
      nodes[i].next = nodes[i + 1];
    }

    if (index === this.#size) {
      this.#tail = nodes[nodes.length - 1];
    }

    const position = this.#goToIndex(index);
    position.current.next = nodes[0];
    nodes[nodes.length - 1].next = position.ahead;

    this.#size += values.length;
  }

  removeAt(index) {
    if (!Number.isInteger(index) || index < 0) {
      throw new Error(`invalid index value of ${index}`);
    }
    if (index >= this.#size) {
      throw new Error(
        `the given index is out of range, the linked list size is ${this.#size}`
      );
    }

    if (index === 0) {
      this.pop();
      return;
    }

    const position = this.#goToIndex(index);
    position.current.next = position.ahead.next;

    if (index === this.#size - 1) {
      this.#tail = position.current;
    }

    this.#size--;
  }

  toString() {
    if (this.#head === null) return 'null';
    let schema = '';
    let temp = this.#head;
    while (temp !== null) {
      schema +=
        typeof temp.value === 'object'
          ? `(${JSON.stringify(temp.value)}) -> `
          : `(${temp.value}) -> `;
      temp = temp.next;
    }
    return schema + 'null';
  }
}
