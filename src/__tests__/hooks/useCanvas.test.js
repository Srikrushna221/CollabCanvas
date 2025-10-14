/* @vitest-environment happy-dom */
import { renderHook, act } from '@testing-library/react';
import { useCanvas } from '../../hooks/useCanvas';

describe('useCanvas Hook', () => {
  test('initializes with default zoom and position', () => {
    const { result } = renderHook(() => useCanvas());
    expect(result.current.scale).toBe(1);
    expect(result.current.position).toEqual({ x: 0, y: 0 });
  });

  test('handles zoom within limits', () => {
    const { result } = renderHook(() => useCanvas());
    act(() => {
      result.current.handleZoom(1.5);
    });
    expect(result.current.scale).toBe(1.5);
  });

  test('prevents zoom beyond max limit', () => {
    const { result } = renderHook(() => useCanvas());
    act(() => {
      result.current.handleZoom(5);
    });
    expect(result.current.scale).toBe(3);
  });

  test('prevents zoom below min limit', () => {
    const { result } = renderHook(() => useCanvas());
    act(() => {
      result.current.handleZoom(0.05);
    });
    expect(result.current.scale).toBe(0.1);
  });

  test('handles pan updates position', () => {
    const { result } = renderHook(() => useCanvas());
    act(() => {
      result.current.handlePan(100, 200);
    });
    expect(result.current.position).toEqual({ x: 100, y: 200 });
  });

  test('converts screen to canvas coordinates', () => {
    const { result } = renderHook(() => useCanvas());
    act(() => {
      result.current.handleZoom(2);
      result.current.handlePan(100, 100);
    });
    const canvasCoords = result.current.screenToCanvas(200, 200);
    expect(canvasCoords).toEqual({ x: 50, y: 50 });
  });
});


