import { screen, fireEvent } from '@testing-library/react';
import { renderWithRouter } from '../test-utils';  
import SearchBar from '../components/search_bar';
import '@testing-library/jest-dom';

test("renders search bar input", () => {
  renderWithRouter(<SearchBar />);
  const input = screen.getByRole("textbox");
  expect(input).toBeInTheDocument();
});

test("updates input value when typing", () => {
  renderWithRouter(<SearchBar />);
  const input = screen.getByRole("textbox");
  fireEvent.change(input, { target: { value: "Jazz" } });
  expect(input.value).toBe("Jazz");
});

test("calls onSearch when pressing Enter", () => {
  const onSearchMock = jest.fn();
  renderWithRouter(<SearchBar onSearch={onSearchMock} />);
  const input = screen.getByRole("textbox");
  fireEvent.change(input, { target: { value: "Rock" } });
  fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
  expect(onSearchMock).toHaveBeenCalledWith("Rock");
});

test("calls onSearch when clicking search icon", () => {
  const onSearchMock = jest.fn();
  renderWithRouter(<SearchBar onSearch={onSearchMock} />);
  const input = screen.getByRole("textbox");
  fireEvent.change(input, { target: { value: "Hip Hop" } });
  const searchButton = screen.getByRole("button"); 
  fireEvent.click(searchButton);
  expect(onSearchMock).toHaveBeenCalledWith("Hip Hop");
});
