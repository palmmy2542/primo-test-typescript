import { merge } from '../src/merge';

describe('merge', () => {
  it('should merge three sorted arrays into one sorted array', () => {
    const collection_1: number[] = [5, 3, 1];
    const collection_2: number[] = [2, 4, 6];
    const collection_3: number[] = [7, 8, 9];
    return expect(merge(collection_1, collection_2, collection_3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('should merge three sorted arrays into one sorted array with different lengths', () => {
    const collection_1: number[] = [5, 3, 1];
    const collection_2: number[] = [2, 4];
    const collection_3: number[] = [7, 8, 9];
    return expect(merge(collection_1, collection_2, collection_3)).toEqual([1, 2, 3, 4, 5, 7, 8, 9]);
  });

  it('should merge three sorted arrays into one sorted array with one empty collection', () => {
    const collection_1: number[] = [5, 3, 1];
    const collection_2: number[] = [2, 4];
    const collection_3: number[] = [];
    return expect(merge(collection_1, collection_2, collection_3)).toEqual([1, 2, 3, 4, 5]);
  });

  it('should merge three sorted arrays into one sorted array with two empty collections', () => {
    const collection_1: number[] = [5, 3, 1];
    const collection_2: number[] = [];
    const collection_3: number[] = [];
    return expect(merge(collection_1, collection_2, collection_3)).toEqual([1, 3, 5]);
  });

  it('should merge three sorted arrays into one sorted array with three empty collections', () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [];
    const collection_3: number[] = [];
    return expect(merge(collection_1, collection_2, collection_3)).toEqual([]);
  });
});
