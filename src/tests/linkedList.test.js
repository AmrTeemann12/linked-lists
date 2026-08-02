import { LinkedList } from '../models/linkedList.js';
import { expect, test } from '@jest/globals';

test('instantiation make new LinkedList object instant of LinkedList', () => {
  const linkedList = new LinkedList();
  expect(linkedList).toBeInstanceOf(LinkedList);
});

describe('instant tests', () => {
  let linkedList;

  beforeEach(() => {
    linkedList = new LinkedList();
  });

  test('"clear" method call clears the list', () => {
    linkedList.append('node 1');
    linkedList.append({ node: 2 });
    linkedList.clear();

    expect(linkedList.head).toBeNull();
    expect(linkedList.tail).toBeNull();
    expect(linkedList.size).toBe(0);
  });

  describe('"append" method', () => {
    test('appends new node with value of "value" to an empty list', () => {
      linkedList.append('value');

      expect(linkedList.size).toBe(1);
      expect(linkedList.tail.value).toBe('value');
    });

    test('updates both the head and tail when appending while list is empty', () => {
      linkedList.append('value');
      expect(linkedList.tail).toBe(linkedList.head);
    });

    test('no duplication', () => {
      linkedList.append('value');
      expect(linkedList.tail.next).toBeNull();
    });

    test('appends new nodes to a list with nodes', () => {
      linkedList.append('value');
      linkedList.append('other value');
      linkedList.append({ other: 'object value' });
      linkedList.append(null);

      expect(linkedList.size).toBe(4);
      expect(linkedList.head.next.value).toBe('other value');
      expect(linkedList.head.next.next.value).toStrictEqual({
        other: 'object value',
      });
      expect(linkedList.tail.value).toBeNull();
    });
  });

  describe('"prepend" method', () => {
    test('prepends new node with value of "value" to the start of an empty list', () => {
      linkedList.prepend('value');

      expect(linkedList.size).toBe(1);
      expect(linkedList.head.value).toBe('value');
    });

    test('correctly updates the tail when prepending while list is empty', () => {
      linkedList.prepend('value');
      expect(linkedList.head).toBe(linkedList.tail);
    });

    test('prepends only one node per call', () => {
      linkedList.prepend('value');
      expect(linkedList.head.next).toBeNull();
    });

    test('prepends new nodes to a list with nodes', () => {
      linkedList.prepend('value');
      linkedList.prepend('other value');
      linkedList.prepend({ other: 'object value' });

      expect(linkedList.size).toBe(3);
      expect(linkedList.head.value).toStrictEqual({ other: 'object value' });
      expect(linkedList.head.next.value).toBe('other value');
      expect(linkedList.tail.value).toBe('value');
    });
  });

  describe('"at" method', () => {
    test('returns undefined when called with any index while list is empty', () => {
      expect(linkedList.at(0)).toBeUndefined();
      expect(linkedList.at(4)).toBeUndefined();
    });

    test('returns the first node value when called with index of 0', () => {
      linkedList.append('value');
      expect(linkedList.at(0)).toBe('value');
    });

    test('returns the third node value when called with index of 2', () => {
      linkedList.append('value1');
      linkedList.append('value2');
      linkedList.append('value3');

      expect(linkedList.at(2)).toBe('value3');
    });

    test('returns undefined for any index value out of linked list range', () => {
      linkedList.append('v');
      linkedList.append('v');

      expect(linkedList.at(2)).toBeUndefined();
      expect(linkedList.at(4)).toBeUndefined();
    });

    test('only accepts positive integers and 0', () => {
      linkedList.append('v');
      linkedList.append('v');

      expect(linkedList.at(-4)).toBeUndefined();
      expect(linkedList.at(1.1)).toBeUndefined();
      expect(linkedList.at()).toBeUndefined();
      expect(linkedList.at('2')).toBeUndefined();
    });
  });

  describe('"pop" method', () => {
    test('returns undefined for empty list', () => {
      expect(linkedList.pop()).toBeUndefined();
    });

    test('returns the first node value and removes it from the list for single-node list', () => {
      linkedList.append('v');

      expect(linkedList.pop()).toBe('v');
      expect(linkedList.size).toBe(0);
    });

    test('returns the first node value and removes it from the list, shifting the list one node forward and leaving all other nodes unaffected', () => {
      linkedList.append('value1');
      linkedList.append('value2');
      linkedList.append('value3');
      linkedList.pop();

      expect(linkedList.size).toBe(2);
      expect(linkedList.head.value).toBe('value2');
      expect(linkedList.tail.value).toBe('value3');
      expect(linkedList.tail.next).toBeNull();
    });

    test('correctly updates the tail when it is affected (removed)', () => {
      linkedList.append('value');
      expect(linkedList.tail.value).toBe(linkedList.pop());
      expect(linkedList.tail).toBeNull();
    });
  });

  describe('"contains" method', () => {
    test('returns true if passed value is within the linked list nodes', () => {
      linkedList.append('value');
      linkedList.append('value2');

      expect(linkedList.contains('value')).toBe(true);
    });

    test('returns false if passed value is not within the linked list nodes', () => {
      linkedList.append('value');
      linkedList.append('value2');

      expect(linkedList.contains('value3')).toBe(false);
    });

    test('always returns false for an empty list', () => {
      expect(linkedList.contains('value')).toBe(false);
    });

    test('works with single-node list', () => {
      linkedList.append('value');

      expect(linkedList.contains('value')).toBe(true);
      expect(linkedList.contains('v')).toBe(false);
    });

    test('works with null', () => {
      linkedList.append(null);
      expect(linkedList.contains(null)).toBe(true);
    });

    test('works with 0', () => {
      linkedList.append(0);
      expect(linkedList.contains(0)).toBe(true);
    });

    test('works with undefined', () => {
      linkedList.append(undefined);
      expect(linkedList.contains(undefined)).toBe(true);
    });

    test('works with empty string', () => {
      linkedList.append('');
      expect(linkedList.contains('')).toBe(true);
    });

    test('works with NaN', () => {
      linkedList.append(NaN);
      expect(linkedList.contains(NaN)).toBe(true);
    });
  });

  describe('"findIndex" method', () => {
    test('returns -1 for unfounded values', () => {
      linkedList.append('value');
      linkedList.append('value2');
      linkedList.append('value3');

      expect(linkedList.findIndex('value4')).toBe(-1);
    });

    test('returns node index with value of the passed value', () => {
      linkedList.append('value');
      linkedList.append('value2');
      linkedList.append('value3');

      expect(linkedList.findIndex('value')).toBe(0);
      expect(linkedList.findIndex('value2')).toBe(1);
      expect(linkedList.findIndex('value3')).toBe(2);
    });

    test('always returns -1 for an empty list', () => {
      expect(linkedList.findIndex('value')).toBe(-1);
    });

    test('works with single-node list', () => {
      linkedList.append('value');

      expect(linkedList.findIndex('value')).toBe(0);
      expect(linkedList.findIndex('v')).toBe(-1);
    });

    test('works with null', () => {
      linkedList.append(null);
      expect(linkedList.findIndex(null)).toBe(0);
    });

    test('works with 0', () => {
      linkedList.append(0);
      expect(linkedList.findIndex(0)).toBe(0);
    });

    test('works with undefined', () => {
      linkedList.append(undefined);
      expect(linkedList.findIndex(undefined)).toBe(0);
    });

    test('works with empty string', () => {
      linkedList.append('');
      expect(linkedList.findIndex('')).toBe(0);
    });

    test('works with NaN', () => {
      linkedList.append(NaN);
      expect(linkedList.findIndex(NaN)).toBe(0);
    });
  });

  describe('"insertAt" method', () => {
    test('inserts new node with specified value in between two nodes at specified index', () => {
      linkedList.append('head');
      linkedList.append('after head');
      linkedList.append('middle');
      linkedList.append('before tail');
      linkedList.append('tail');
      linkedList.insertAt(3, 'other value');
      linkedList.insertAt(1, 'value');

      expect(linkedList.size).toBe(7);
      expect(linkedList.head.next.value).toBe('value');
      expect(linkedList.head.next.next.value).toBe('after head');
      expect(linkedList.head.next.next.next.next.value).toBe('other value');
      expect(linkedList.head.next.next.next.next.next.value).toBe(
        'before tail'
      );
    });

    test('inserts new node at the start of the list when index is 0', () => {
      linkedList.append('head');
      linkedList.append('tail');
      linkedList.insertAt(0, 'value');

      expect(linkedList.head.value).toBe('value');
      expect(linkedList.head.next.value).toBe('head');
    });

    test('inserts new node at the end of the list if index refers to the list end', () => {
      linkedList.append('head');
      linkedList.append('tail');
      linkedList.insertAt(2, 'value');

      expect(linkedList.head.next.next.value).toBe('value');
      expect(linkedList.head.next.next.next).toBeNull();
    });

    test('correctly updates the tail reference when inserting at the end of the list', () => {
      linkedList.append('head');
      linkedList.append('tail');
      linkedList.insertAt(2, 'value');

      expect(linkedList.tail.value).toBe('value');
      expect(linkedList.tail.next).toBeNull();
    });

    test('accepts multiple values and inserts them in order at specified index each in its node', () => {
      linkedList.append('head');
      linkedList.append('tail');
      linkedList.insertAt(1, 'value', 'after value', 'after after value');

      expect(linkedList.size).toBe(5);
      expect(linkedList.head.next.value).toBe('value');
      expect(linkedList.head.next.next.value).toBe('after value');
      expect(linkedList.head.next.next.next.value).toBe('after after value');
      expect(linkedList.tail.value).toBe('tail');
    });

    test('inserts multiple nodes with given values at the list beginning when index is 0', () => {
      linkedList.append('head');
      linkedList.append('tail');
      linkedList.insertAt(0, 'value', 'after value', 'after after value');

      expect(linkedList.head.value).toBe('value');
      expect(linkedList.head.next.value).toBe('after value');
      expect(linkedList.head.next.next.value).toBe('after after value');
      expect(linkedList.head.next.next.next.value).toBe('head');
    });

    test('inserts multiple nodes with given values at the list end when index refers to the list end', () => {
      linkedList.append('head');
      linkedList.insertAt(1, 'value', 'after value', 'after after value');

      expect(linkedList.head.next.value).toBe('value');
      expect(linkedList.head.next.next.value).toBe('after value');
      expect(linkedList.tail.value).toBe('after after value');
      expect(linkedList.tail.next).toBeNull();
    });

    test('throws for index exceeding list size', () => {
      expect(() => linkedList.insertAt(1, 'value')).toThrow(
        'the given index exceeds the linked list size of 0'
      );

      linkedList.append('head');
      linkedList.append('tail');
      expect(() => linkedList.insertAt(33, 'value')).toThrow(
        'the given index exceeds the linked list size of 2'
      );
    });

    test('throws for invalid index value', () => {
      linkedList.append('head');
      linkedList.append('tail');

      expect(() => linkedList.insertAt(-2, 'value')).toThrow(
        'invalid index value of -2'
      );
      expect(() => linkedList.insertAt(1.1, 'value')).toThrow(
        'invalid index value of 1.1'
      );
      expect(() => linkedList.insertAt('2', 'value')).toThrow(
        'invalid index value of 2'
      );
    });

    test('throws with no value/ values passed', () => {
      expect(() => linkedList.insertAt(0)).toThrow('no value specified');
    });
  });

  describe('"removeAt" method', () => {
    test('removes the node at the specified index', () => {
      linkedList.append('head');
      linkedList.append('mid');
      linkedList.append('tail');
      linkedList.removeAt(1);

      expect(linkedList.size).toBe(2);
      expect(linkedList.head.next.value).toBe('tail');
    });

    test('removes the head node when index is 0 and shift the list one node forward', () => {
      linkedList.append('head');
      linkedList.append('mid');
      linkedList.append('tail');
      linkedList.removeAt(0);

      expect(linkedList.head.value).toBe('mid');
    });

    test('removes the tail node when index refers to it and correctly updates tail reference', () => {
      linkedList.append('head');
      linkedList.append('mid');
      linkedList.append('tail');
      linkedList.removeAt(2);

      expect(linkedList.head.next.next).toBeNull();
      expect(linkedList.tail.value).toBe('mid');
      expect(linkedList.tail.next).toBeNull();
    });

    test('throws for out of range index', () => {
      expect(() => linkedList.removeAt(0)).toThrow(
        'the given index is out of range, the linked list size is 0'
      );
      expect(() => linkedList.removeAt(1)).toThrow(
        'the given index is out of range, the linked list size is 0'
      );

      linkedList.append('head');
      linkedList.append('tail');
      expect(() => linkedList.removeAt(33)).toThrow(
        'the given index is out of range, the linked list size is 2'
      );
    });

    test('throws for invalid index value', () => {
      linkedList.append('head');
      linkedList.append('tail');

      expect(() => linkedList.removeAt(-2)).toThrow(
        'invalid index value of -2'
      );
      expect(() => linkedList.removeAt(1.1)).toThrow(
        'invalid index value of 1.1'
      );
      expect(() => linkedList.removeAt('2')).toThrow(
        'invalid index value of 2'
      );
    });
  });

  describe('"toString" method', () => {
    test('returns "null" if list is empty', () => {
      expect(linkedList.toString()).toBe('null');
    });

    test('returns schema of the current values in a single-node list', () => {
      linkedList.append('value');
      expect(linkedList.toString()).toBe('(value) -> null');
    });

    test('returns schema of the current values in a multi-nodes list', () => {
      linkedList.append('value');
      linkedList.append('other value');
      linkedList.append('brand new other value');

      expect(linkedList.toString()).toBe(
        '(value) -> (other value) -> (brand new other value) -> null'
      );
    });

    test('returns schema of the current values in a multi-nodes list of various types', () => {
      linkedList.append('value');
      linkedList.append(false);
      linkedList.append(-2);
      linkedList.append(21.2);
      linkedList.append(NaN);
      linkedList.append(undefined);
      linkedList.append(null);

      expect(linkedList.toString()).toBe(
        '(value) -> (false) -> (-2) -> (21.2) -> (NaN) -> (undefined) -> (null) -> null'
      );
    });

    test('works with objects and arrays', () => {
      const obj = { str: 'val', value: 1, values: [2, 3, 4] };
      const arr = [null, NaN, 'Amr', { v: 22, k: 'v' }];
      linkedList.append(obj);
      linkedList.append(arr);

      expect(linkedList.toString()).toBe(
        `(${JSON.stringify(obj)}) -> (${JSON.stringify(arr)}) -> null`
      );
    });
  });
});
