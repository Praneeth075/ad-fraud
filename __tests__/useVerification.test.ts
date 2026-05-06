import { renderHook, act } from "@testing-library/react";
import { useVerification } from "@/hooks/useVerification";

jest.useFakeTimers();

describe("useVerification", () => {
  afterEach(() => {
    jest.clearAllTimers();
  });

  it("starts in idle state", () => {
    const { result } = renderHook(() => useVerification());
    expect(result.current.scanState).toBe("idle");
    expect(result.current.isVerified).toBe(false);
    expect(result.current.userProfile).toBeNull();
    expect(result.current.documentProgress).toBe(0);
  });

  it("transitions to scanning then complete on phone verification", () => {
    const { result } = renderHook(() => useVerification());
    act(() => {
      result.current.startPhoneVerification("+1 (555) 000-0000");
    });
    expect(result.current.scanState).toBe("scanning");

    act(() => {
      jest.advanceTimersByTime(2500);
    });
    expect(result.current.scanState).toBe("complete");
    expect(result.current.isVerified).toBe(true);
  });

  it("increments document progress during scan", () => {
    const { result } = renderHook(() => useVerification());
    act(() => {
      result.current.startDocumentScan();
    });
    act(() => {
      jest.advanceTimersByTime(500);
    });
    expect(result.current.documentProgress).toBeGreaterThan(0);
  });

  it("reaches 100% and sets userProfile after full scan", () => {
    const { result } = renderHook(() => useVerification());
    act(() => {
      result.current.startDocumentScan();
    });
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(result.current.documentProgress).toBe(100);
    expect(result.current.userProfile).not.toBeNull();
  });

  it("resets all state", () => {
    const { result } = renderHook(() => useVerification());
    act(() => {
      result.current.startPhoneVerification("+1 (555) 000-0000");
      jest.advanceTimersByTime(2500);
    });
    act(() => {
      result.current.reset();
    });
    expect(result.current.scanState).toBe("idle");
    expect(result.current.isVerified).toBe(false);
    expect(result.current.phoneNumber).toBe("");
  });
});
