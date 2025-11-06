/**
 * Utility functions for determining which squares should flash based on level rules
 */

const GRID_SIZE = 5;
const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;

/**
 * Check if a number is prime
 */
function isPrime(num: number): boolean {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  
  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

/**
 * Get row and column from index
 */
function getRowCol(index: number): { row: number; col: number } {
  return {
    row: Math.floor(index / GRID_SIZE),
    col: index % GRID_SIZE
  };
}

/**
 * Get index from row and column
 */
function getIndex(row: number, col: number): number {
  return row * GRID_SIZE + col;
}

/**
 * Get all indices that should flash based on level rule
 */
export function getFlashingIndices(level: number): number[] {
  const indices: number[] = [];

  switch (level) {
    case 1:
      // Even indices: index % 2 === 0
      for (let i = 0; i < TOTAL_CELLS; i++) {
        if (i % 2 === 0) {
          indices.push(i);
        }
      }
      break;

    case 2:
      // Diagonals: (row === col) or (row + col === 4)
      for (let i = 0; i < TOTAL_CELLS; i++) {
        const { row, col } = getRowCol(i);
        if (row === col || row + col === 4) {
          indices.push(i);
        }
      }
      break;

    case 3:
      // Prime numbers: index is prime
      for (let i = 0; i < TOTAL_CELLS; i++) {
        if (isPrime(i)) {
          indices.push(i);
        }
      }
      break;

    case 4:
      // Center cluster: center (12) and its 4 direct neighbors
      const centerIndex = 12; // Row 2, Col 2
      const centerRow = 2;
      const centerCol = 2;
      indices.push(centerIndex);
      
      // Top, Bottom, Left, Right neighbors
      const neighbors = [
        { row: centerRow - 1, col: centerCol }, // Top
        { row: centerRow + 1, col: centerCol }, // Bottom
        { row: centerRow, col: centerCol - 1 }, // Left
        { row: centerRow, col: centerCol + 1 }  // Right
      ];
      
      neighbors.forEach(({ row, col }) => {
        if (row >= 0 && row < GRID_SIZE && col >= 0 && col < GRID_SIZE) {
          indices.push(getIndex(row, col));
        }
      });
      break;

    case 5:
      // (row + col) % 3 === 0
      for (let i = 0; i < TOTAL_CELLS; i++) {
        const { row, col } = getRowCol(i);
        if ((row + col) % 3 === 0) {
          indices.push(i);
        }
      }
      break;

    default:
      // Default: empty array
      break;
  }

  return indices.sort((a, b) => a - b);
}

/**
 * Get level description for hints (shown after wrong answer)
 */
export function getLevelHint(level: number): string {
  switch (level) {
    case 1:
      return "Hint: Think about even numbers...";
    case 2:
      return "Hint: Look at the diagonals of the grid...";
    case 3:
      return "Hint: Prime numbers are special...";
    case 4:
      return "Hint: Start from the center and look at neighbors...";
    case 5:
      return "Hint: Consider the sum of row and column positions...";
    default:
      return "Try to find the pattern!";
  }
}

export const MAX_LEVEL = 5;
export const GRID_SIZE_CONST = GRID_SIZE;


