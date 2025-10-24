import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import SearchBar from "../components/search_bar";

test("renders search bar input", () => {
  render(<SearchBar />);
  const input = screen.getByRole("textbox");
  expect(input).toBeInTheDocument();
});
