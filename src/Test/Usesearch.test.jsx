import { renderHook, act } from "@testing-library/react";
import { useSearch } from "../hooks/useProducts";

const PRODUCTS = [
  { id: "1", name: "Mechanical Keyboard", category: "Electronics", sku: "KB-001" },
  { id: "2", name: "Desk Lamp", category: "Home & Office", sku: "DL-002" },
  { id: "3", name: "Headphones", category: "Electronics", sku: "HP-003" },
];

describe("useSearch hook", () => {
  it("returns all items when query is empty", () => {
    const { result } = renderHook(() => useSearch(PRODUCTS));
    expect(result.current.filtered).toHaveLength(3);
  });

  it("filters by name", () => {
    const { result } = renderHook(() => useSearch(PRODUCTS));
    act(() => result.current.setQuery("keyboard"));
    expect(result.current.filtered).toHaveLength(1);
    expect(result.current.filtered[0].name).toBe("Mechanical Keyboard");
  });

  it("filters by category (case-insensitive)", () => {
    const { result } = renderHook(() => useSearch(PRODUCTS));
    act(() => result.current.setQuery("electronics"));
    expect(result.current.filtered).toHaveLength(2);
  });

  it("filters by SKU", () => {
    const { result } = renderHook(() => useSearch(PRODUCTS));
    act(() => result.current.setQuery("DL-002"));
    expect(result.current.filtered).toHaveLength(1);
    expect(result.current.filtered[0].name).toBe("Desk Lamp");
  });
it("returns empty array when no match", () => {
    const { result } = renderHook(() => useSearch(PRODUCTS));
    act(() => result.current.setQuery("zzznomatch"));
    expect(result.current.filtered).toHaveLength(0);
  });

  it("resets to all items when query is cleared", () => {
    const { result } = renderHook(() => useSearch(PRODUCTS));
    act(() => result.current.setQuery("lamp"));
    expect(result.current.filtered).toHaveLength(1);
    act(() => result.current.setQuery(""));
    expect(result.current.filtered).toHaveLength(3);
  });

  it("exposes current query value", () => {
    const { result } = renderHook(() => useSearch(PRODUCTS));
    act(() => result.current.setQuery("test"));
    expect(result.current.query).toBe("test");
  });
});