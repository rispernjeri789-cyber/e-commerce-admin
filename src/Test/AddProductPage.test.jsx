import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ProductProvider } from "../context/ProductContext";
import AddProductPage from "../pages/AddProductPage";

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

const renderPage = () =>
  render(
    <ProductProvider>
      <MemoryRouter>
        <AddProductPage />
      </MemoryRouter>
    </ProductProvider>
  );

describe("AddProductPage", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it("renders the form heading", () => {
    renderPage();
    expect(screen.getByText("ADD PRODUCT")).toBeInTheDocument();
  });
it("shows validation errors when submitting empty form", async () => {
    renderPage();
    fireEvent.click(screen.getAllByText("ADD PRODUCT")[1]); // submit button
    await waitFor(() => {
      expect(screen.getByText("Product name is required.")).toBeInTheDocument();
    });
  });

  it("shows price error for invalid price", async () => {
    renderPage();
    fireEvent.change(screen.getByPlaceholderText("e.g. Mechanical Keyboard Pro"), {
      target: { value: "Test Product" },
    });
    fireEvent.click(screen.getAllByText("ADD PRODUCT")[1]);
    await waitFor(() => {
      expect(screen.getByText("Enter a valid price.")).toBeInTheDocument();
    });
  });

  it("clears validation error when field is filled", async () => {
    renderPage();
    fireEvent.click(screen.getAllByText("ADD PRODUCT")[1]);
    await waitFor(() =>
      expect(screen.getByText("Product name is required.")).toBeInTheDocument()
    );
    fireEvent.change(screen.getByPlaceholderText("e.g. Mechanical Keyboard Pro"), {
      target: { value: "My Product" },
    });
    await waitFor(() =>
      expect(screen.queryByText("Product name is required.")).not.toBeInTheDocument()
    );
  });
  it("resets the form when Reset button is clicked", () => {
    renderPage();
    const nameInput = screen.getByPlaceholderText("e.g. Mechanical Keyboard Pro");
    fireEvent.change(nameInput, { target: { value: "Test" } });
    fireEvent.click(screen.getByText("Reset"));
    expect(nameInput.value).toBe("");
  });

  it("submits successfully with valid data", async () => {
    renderPage();
    fireEvent.change(screen.getByPlaceholderText("e.g. Mechanical Keyboard Pro"), {
      target: { value: "Test Keyboard" },
    });
    fireEvent.change(screen.getByPlaceholderText("0.00"), {
      target: { value: "99.99" },
    });
    fireEvent.change(screen.getByPlaceholderText("0"), {
      target: { value: "10" },
    });
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Electronics" },
    });
    fireEvent.click(screen.getAllByText("ADD PRODUCT")[1]);
    await waitFor(() =>
      expect(screen.getByText(/Product added/)).toBeInTheDocument()
    );
  });
});