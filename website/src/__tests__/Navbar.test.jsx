import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom"; // ✅ provides routing context
import Navbar from "../components/navbar";

test("renders navbar links", () => {
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

  expect(screen.getByText(/Home/i)).toBeInTheDocument();
  expect(screen.getByText(/Artists/i)).toBeInTheDocument();
  expect(screen.getByText(/Concerts/i)).toBeInTheDocument();
  expect(screen.getByText(/Genres/i)).toBeInTheDocument();
});
