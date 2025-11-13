import { screen } from '@testing-library/react';
import { renderWithRouter } from '../test-utils';  
import SearchBar from '../components/search_bar';
import '@testing-library/jest-dom';

test("renders search bar input", () => {
  renderWithRouter(<SearchBar />);
  const input = screen.getByRole("textbox");
  expect(input).toBeInTheDocument();
});