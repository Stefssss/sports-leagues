import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useDebounce } from "@/hooks/useDebounce";

vi.useFakeTimers();

describe("useDebounce", () => {
  it("updates value after delay", () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce({ value, delay }), {
      initialProps: { value: "a", delay: 300 },
    });

    expect(result.current).toBe("a");
    rerender({ value: "b", delay: 300 });
    act(() => vi.advanceTimersByTime(300));
    expect(result.current).toBe("b");
  });
});
