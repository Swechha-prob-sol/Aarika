import { render, screen } from '@testing-library/react';
import App from './App';

// basic CRA starter test hai, abhi routes/providers ke hisaab se update karna baki hai
test('renders learn react link', () => {
   render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
