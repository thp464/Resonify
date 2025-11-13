import { screen } from '@testing-library/react';
import { renderWithRouter } from '../test-utils';
import Genres from '../pages/Genres';

test("renders genres page header", () => {
  renderWithRouter(<Genres />);
  expect(screen.getByText(/Genres/i)).toBeInTheDocument();
});