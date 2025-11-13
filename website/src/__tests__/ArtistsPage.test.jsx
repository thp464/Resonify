import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import Artists from '../pages/Artists';

test('renders artists page header', () => {
  render(
    <MemoryRouter>
      <Artists />
    </MemoryRouter>
  );
  expect(screen.getByText(/Artists/i)).toBeInTheDocument();
});
