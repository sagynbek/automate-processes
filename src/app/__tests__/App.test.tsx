import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from 'src/app/App';

test('opens a tool from the dashboard and goes back', () => {
  render(<App />);

  fireEvent.click(screen.getByText('Fix paragraph cases'));
  expect(screen.getByText('Back')).toBeInTheDocument();

  fireEvent.click(screen.getByText('Back'));
  expect(screen.getByText('Seperate joined words')).toBeInTheDocument();
});
