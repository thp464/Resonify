import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import About from "../pages/about";

test("renders about page title", () => {
  render(<About />);
  expect(screen.getByText(/About/i)).toBeInTheDocument();
});
