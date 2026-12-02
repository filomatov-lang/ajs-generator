import canIterate from '../app.js';

describe('canIterate', () => {
  test.each([
    [new Map(), true],
    [new Set(), true],
    [null, false],
    [10, false],
    [undefined, false],
    ['netology', true],
  ])('%s -> %s', (value, expected) => {
    expect(canIterate(value)).toBe(expected);
  });
});
