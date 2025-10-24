import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Concerts from "../pages/Concerts";

test("renders concerts page header", () => {
  render(<Concerts />);
  expect(screen.getByText(/Concerts/i)).toBeInTheDocument();
});
