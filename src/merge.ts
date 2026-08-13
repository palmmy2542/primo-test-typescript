export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  let i = collection_1.length - 1;
  let j = 0;
  let k = 0;

  while (
    i >= 0 ||
    j < collection_2.length ||
    k < collection_3.length
  ) {
    const has1 = i >= 0;
    const has2 = j < collection_2.length;
    const has3 = k < collection_3.length;

    if (
      has1 &&
      (!has2 || collection_1[i] <= collection_2[j]) &&
      (!has3 || collection_1[i] <= collection_3[k])
    ) {
      result.push(collection_1[i]);
      i--;
    } else if (
      has2 &&
      (!has3 || collection_2[j] <= collection_3[k])
    ) {
      result.push(collection_2[j]);
      j++;
    } else {
      result.push(collection_3[k]);
      k++;
    }
  }

  return result;
}
