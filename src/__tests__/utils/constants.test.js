import { CANVAS_WIDTH, CANVAS_HEIGHT, RECTANGLE_WIDTH, RECTANGLE_HEIGHT, RECTANGLE_COLOR } from '../../utils/constants';

describe('Constants', () => {
  test('Canvas dimensions are defined correctly', () => {
    expect(CANVAS_WIDTH).toBe(5000);
    expect(CANVAS_HEIGHT).toBe(5000);
  });

  test('Rectangle defaults are defined correctly', () => {
    expect(RECTANGLE_WIDTH).toBe(150);
    expect(RECTANGLE_HEIGHT).toBe(100);
    expect(RECTANGLE_COLOR).toBe('#3B82F6');
  });
});


