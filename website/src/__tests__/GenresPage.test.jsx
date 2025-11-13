import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Genres from '../pages/Genres';
import '@testing-library/jest-dom/extend-expect';

const renderWithRouter = (ui) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

test('renders genres page header', () => {
  renderWithRouter(<Genres />);
  expect(screen.getByText(/Genres/i)).toBeInTheDocument();
});
