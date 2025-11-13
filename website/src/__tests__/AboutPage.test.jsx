import { screen } from "@testing-library/react";
import { renderWithRouter } from "../test-utils";
import About from "../pages/about.jsx";
import '@testing-library/jest-dom';


test("renders about page header", () => {
  renderWithRouter(<About />);
  expect(screen.getByText(/About/i)).toBeInTheDocument();
});
