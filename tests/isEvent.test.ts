import { describe, it, expect } from 'vitest';
import { isEven } from '../src/isEven';

describe('isEven function', () => {
  it('returns true for even numbers', () => {
    expect(isEven(6)).toBe(true);
  });

  it('returns false for odd numbers', () => {
    expect(isEven(7)).toBe(false);
  });
});
