import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Artists from "../pages/Artists";

test("renders artists page header", () => {
  render(<Artists />);
  expect(screen.getByText(/Artists/i)).toBeInTheDocument();
});
