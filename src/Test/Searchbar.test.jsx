import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "../components/SearchBar";

describe("SearchBar", () => {
  it("renders the input with placeholder", () => {
    render(<SearchBar query="" onChange={() => {}} placeholder="Search products…" />);
    expect(screen.getByPlaceholderText("Search products…")).toBeInTheDocument();
  });

  it("calls onChange when user types", () => {
    const onChange = jest.fn();
    render(<SearchBar query="" onChange={onChange} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "keyboard" } });
    expect(onChange).toHaveBeenCalledWith("keyboard");
  });

  it("shows clear button when query is not empty", () => {
    render(<SearchBar query="hello" onChange={() => {}} />);
    expect(screen.getByText("✕")).toBeInTheDocument();
  });

  it("calls onChange with empty string when clear is clicked", () => {
    const onChange = jest.fn();
    render(<SearchBar query="hello" onChange={onChange} />);
    fireEvent.click(screen.getByText("✕"));
    expect(onChange).toHaveBeenCalledWith("");
  });

  it("does not show clear button when query is empty", () => {
    render(<SearchBar query="" onChange={() => {}} />);
    expect(screen.queryByText("✕")).not.toBeInTheDocument();
  });
});