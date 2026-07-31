import { Node } from '../models/node.js';
import { expect } from '@jest/globals';

test('instantiation results in new Node object instant of Node', () => {
  const node = new Node();
  expect(node).toBeInstanceOf(Node);
});

describe('instant tests', () => {
  test('has value property of passed value', () => {
    const node = new Node('value');
    const node2 = new Node(null);
    const node3 = new Node({ k: 'v', num: 22 });

    expect(node.value).toBe('value');
    expect(node2.value).toBeNull();
    expect(node3.value).toStrictEqual({ k: 'v', num: 22 });
  });

  test('has next property of null', () => {
    const node = new Node();
    expect(node.next).toBeNull();
  });
});
