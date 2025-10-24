import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import InstanceCard from "../components/instance_card";

test("renders instance card with placeholder title", () => {
  const mockData = { artist_id: 1, name: "Sample Instance" };

  render(
    <MemoryRouter>
      <InstanceCard data={mockData} type="artist" />
    </MemoryRouter>
  );

  expect(screen.getByText(/Sample Instance/i)).toBeInTheDocument();
});
