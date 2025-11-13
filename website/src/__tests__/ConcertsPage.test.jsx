import { screen } from '@testing-library/react';
import { renderWithRouter } from '../test-utils';
import Concerts from '../pages/Concerts';
import '@testing-library/jest-dom/extend-expect';


test("renders concerts page header", () => {
  renderWithRouter(<Concerts />);  
  expect(screen.getByText(/Concerts/i)).toBeInTheDocument();
});