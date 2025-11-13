import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import Artists from '../pages/Artists';
import '@testing-library/jest-dom';


test('renders artists page header', () => {
  render(
    <MemoryRouter>
      <Artists />
    </MemoryRouter>
  );
  expect(screen.getByText(/Artists/i)).toBeInTheDocument();
});
