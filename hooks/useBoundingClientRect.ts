import { RefObject, useCallback, useEffect, useState } from "react";
import { NativeMethods } from "react-native";

export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

/**
 * Works with View, TextInput, or any native component that supports measureInWindow
 */
export function useBoundingClientRect<T extends NativeMethods>(
  ref: RefObject<T | null | undefined>
) {
  const [rect, setRect] = useState<Rect|null>(null);

  const update = useCallback(() => {
    if (!ref.current) return;
    ref.current.measureInWindow((x, y, width, height) => {
      setRect({ x, y, width, height });
    });
  }, [ref]);

  useEffect(() => {
    update();
  }, [update]);

  return [rect, update] as const;
}
