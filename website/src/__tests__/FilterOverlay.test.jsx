import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import FilterOverlay from "../components/filter_overlay";

test("renders filter overlay title", () => {
  render(<FilterOverlay />);
  expect(screen.getByText(/Filter & Sort/i)).toBeInTheDocument();
});
