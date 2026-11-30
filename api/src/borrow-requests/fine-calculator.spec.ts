import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('should return zero when a book is returned on time', () => {
    const dueDate = new Date('2026-11-20T12:00:00Z');
    const returnDate = new Date('2026-11-20T12:00:00Z');

    expect(calculateFine(dueDate, returnDate)).toBe(0);
  });

  it('should calculate a fine for a book returned late', () => {
    const dueDate = new Date('2026-11-20T12:00:00Z');
    const returnDate = new Date('2026-11-23T12:00:00Z');

    expect(calculateFine(dueDate, returnDate)).toBe(30);
  });
});
