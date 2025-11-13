import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '../pages/home';
import '@testing-library/jest-dom';

jest.mock('../components/search_bar', () => {
  return jest.fn(() => <div data-testid="search-bar-mock" />);
});

describe('Home Page', () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
  });

  test('renders main heading', () => {
    const heading = screen.getByRole('heading', { name: /support your local artist/i });
    expect(heading).toBeInTheDocument();
  });

  test('renders "Get Started" button linking to /artists', () => {
    const button = screen.getByRole('link', { name: /get started/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('href', '/artists');
  });
});
