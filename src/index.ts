import { merge } from './merge';

function main(): void {
  const collection_1 = [9, 7, 5]; // descending (max -> min)
  const collection_2 = [1, 3, 6]; // ascending  (min -> max)
  const collection_3 = [2, 4, 8]; // ascending  (min -> max)

  try {
    const result = merge(collection_1, collection_2, collection_3);
    console.log('Merged result:', result);
  } catch (error) {
    console.error((error as Error).message);
  }
}

main();
