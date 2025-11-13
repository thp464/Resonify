import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Filters from "../components/filters";

jest.mock('../services/filterAPI', () => ({
  getSortOptionAPI: jest.fn(),
}));

import { getSortOptionAPI } from '../services/filterAPI';

describe("Filters component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders Filters button", () => {
    render(<Filters />);
    expect(screen.getByText(/Filters/i)).toBeInTheDocument();
  });

  test("calls onOpen when Filters button is clicked", () => {
    const onOpenMock = jest.fn();
    render(<Filters onOpen={onOpenMock} />);
    const button = screen.getByText(/Filters/i);
    fireEvent.click(button);
    expect(onOpenMock).toHaveBeenCalledTimes(1);
  });

  test("displays sort option if provided", () => {
    // Mock getSortOptionAPI to return a sort value
    getSortOptionAPI.mockReturnValue("Name");

    render(<Filters />);
    expect(screen.getByText(/Sort By: Name/i)).toBeInTheDocument();
  });

  test("does not display sort option if null", () => {
    getSortOptionAPI.mockReturnValue(null);

    render(<Filters />);
    expect(screen.queryByText(/Sort By:/i)).not.toBeInTheDocument();
  });
});
