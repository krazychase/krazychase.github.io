import React from 'react';
import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';
import resumeData from './resumeData';

test('renders the portfolio and resume download', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: `${resumeData.name}.` })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
  expect(screen.getByRole('link', { name: /download cv/i })).toHaveAttribute('href', '/files/resume.pdf');
});
