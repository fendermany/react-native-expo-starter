import { capitalize, truncate } from '../src/utils/format';

describe('truncate', () => {
  it('returns the original string when it is within the limit', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('appends an ellipsis when the string is too long', () => {
    expect(truncate('hello world', 5)).toBe('hell…');
  });
});

describe('capitalize', () => {
  it('uppercases the first character', () => {
    expect(capitalize('dmitry')).toBe('Dmitry');
  });

  it('returns an empty string unchanged', () => {
    expect(capitalize('')).toBe('');
  });
});
