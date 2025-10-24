import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Filters from "../components/filters";

test("renders filters section", () => {
  render(<Filters />);
  expect(screen.getByText(/Filters/i)).toBeInTheDocument();
});
