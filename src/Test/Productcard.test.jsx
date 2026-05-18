import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const mockProduct = {
  id: "1",
  name: "Mechanical Keyboard Pro",
  category: "Electronics",
  price: 189.99,
  stock: 42,
  description: "Tactile switches, RGB backlit.",
  sku: "KB-PRO-001",
  image: "",
};

const lowStockProduct = { ...mockProduct, stock: 5 };

const renderCard = (product = mockProduct, onDelete = jest.fn()) =>
  render(
    <MemoryRouter>
      <ProductCard product={product} onDelete={onDelete} />
    </MemoryRouter>
  );

describe("ProductCard", () => {
  it("renders product name", () => {
    renderCard();
    expect(screen.getByText("Mechanical Keyboard Pro")).toBeInTheDocument();
  });
   it("renders product price formatted", () => {
    renderCard();
    expect(screen.getByText("$189.99")).toBeInTheDocument();
  });

  it("renders product SKU", () => {
    renderCard();
    expect(screen.getByText(/KB-PRO-001/)).toBeInTheDocument();
  });

  it("renders category badge", () => {
    renderCard();
    expect(screen.getByText("Electronics")).toBeInTheDocument();
  });

  it("shows normal stock label for stock >= 10", () => {
    renderCard();
    expect(screen.getByText("42 in stock")).toBeInTheDocument();
  });

  it("shows low-stock styling for stock < 10", () => {
    renderCard(lowStockProduct);
    const stockEl = screen.getByText("5 in stock");
    expect(stockEl.className).toMatch(/red/);
  });

  it("calls onDelete when Delete button is clicked", () => {
    const onDelete = jest.fn();
    renderCard(mockProduct, onDelete);
    fireEvent.click(screen.getByText("Delete"));
    expect(onDelete).toHaveBeenCalledWith("1");
  });
  it("renders a placeholder when no image is provided", () => {
    renderCard();
    expect(screen.getByText("📦")).toBeInTheDocument();
  });
});