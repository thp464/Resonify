import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Genres from "../pages/Genres";

test("renders genres page header", () => {
  render(<Genres />);
  expect(screen.getByText(/Genres/i)).toBeInTheDocument();
});
