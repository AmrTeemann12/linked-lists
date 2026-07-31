import { Node } from './node.js';

export class LinkedList {
  #head = null;
  #size = 0;

  get head() {
    return this.#head;
  }

  get tail() {
    if (this.#head === null) return null;

    let temp = this.#head;
    while (temp.next !== null) temp = temp.next;
    return temp;
  }

  clear() {
    this.#head = null;
    this.#size = 0;
  }

  append(value) {
    this.#size++;
    const node = new Node(value);

    if (this.#head === null) {
      this.#head = node;
      return;
    }

    let temp = this.#head;
    while (temp.next !== null) temp = temp.next;
    temp.next = node;
  }

  prepend(value) {
    this.#size++;
    const node = new Node(value);

    if (this.#head === null) {
      this.#head = node;
      return;
    }

    const temp = this.#head;
    this.#head = node;
    node.next = temp;
  }

  size() {
    return this.#size;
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
    this.#size--;

    const temp = this.#head;
    this.#head = temp.next;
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

    let current = null;
    let ahead = this.#head;
    for (let i = 0; i < index; i++) {
      current = ahead;
      ahead = ahead.next;
    }
    current.next = nodes[0];
    nodes[nodes.length - 1].next = ahead;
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

    let current = null;
    let ahead = this.#head;
    for (let i = 0; i < index; i++) {
      current = ahead;
      ahead = ahead.next;
    }
    current.next = ahead.next;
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
