import { render, screen } from "@testing-library/react";
import { renderWithRouter } from '../test-utils';
import About from "../pages/about";

test("renders artists page header", () => {
  renderWithRouter(<Artists />); 
  expect(screen.getByText(/Artists/i)).toBeInTheDocument();
});
