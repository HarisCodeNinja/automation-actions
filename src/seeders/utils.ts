import { faker } from '@faker-js/faker';

/**
 * Utility functions for seeders
 */

/**
 * Get a random element from an array
 */
export function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Get multiple random elements from an array
 */
export function randomElements<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, array.length));
}

/**
 * Generate a random date between two dates
 */
export function randomDateBetween(start: Date, end: Date): Date {
  return faker.date.between({ from: start, to: end });
}

/**
 * Generate a random past date within specified years
 */
export function randomPastDate(years: number = 5): Date {
  return faker.date.past({ years });
}

/**
 * Generate a random future date within specified years
 */
export function randomFutureDate(years: number = 2): Date {
  return faker.date.future({ years });
}

/**
 * Generate a random boolean with specified probability
 * @param probability - Probability of returning true (0-1)
 */
export function randomBoolean(probability: number = 0.5): boolean {
  return Math.random() < probability;
}

/**
 * Generate a random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a unique identifier string
 */
export function uniqueId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Shuffle an array
 */
export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
