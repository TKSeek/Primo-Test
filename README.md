# TypeScript Merge Assignment

## Problem

Write a TypeScript project with unit tests for implementing a function with this interface
  merge (int[] collection_1, int[] collection_2, int[] collection_3) : int []
That returns a sorted array in ascending.

### Given:

- collection_1 sorted ascending
- collection_2 sorted ascending
- collection_3 sorted descending

### Constraint:

- Do NOT allow the use of any sort function

---

## Approach
1. Reverse collection_3 from descending to ascending array
2. Compare the smallest current element from each array
3. Append the smallest value to the result array
4. Repeat until all arrays are consumed

---

## How to Setup

Install dependencies:

  npm install

Run tests:

  npm test
