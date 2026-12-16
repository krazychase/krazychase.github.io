import React from 'react';
import { render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';
import resumeData from './resumeData';

afterEach(() => {
  for (const src of ['/js/plugins.js', '/js/main.js']) {
    document.querySelector(`script[src="${src}"]`)?.remove();
  }
  vi.restoreAllMocks();
});

test('renders the portfolio without React warnings and loads theme scripts once in StrictMode', () => {
  const consoleError = vi.spyOn(console, 'error');
  render(<React.StrictMode><App /></React.StrictMode>);

  expect(screen.getByRole('heading', { name: `${resumeData.name}.` })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
  expect(screen.getByRole('link', { name: /download cv/i })).toHaveAttribute('href', '/files/resume.pdf');
  expect(consoleError).not.toHaveBeenCalled();
  const scripts = document.head.querySelectorAll<HTMLScriptElement>(
    'script[src="/js/plugins.js"], script[src="/js/main.js"]'
  );
  expect(Array.from(scripts, script => script.getAttribute('src'))).toEqual([
    '/js/plugins.js',
    '/js/main.js',
  ]);
  expect(Array.from(scripts, script => script.async)).toEqual([false, false]);
});

test('renders work achievements as bullet points', () => {
  render(<App />);

  const firstAchievement = screen.getByText(resumeData.work[0].Achievements[0]);
  const achievementsList = firstAchievement.closest('ul');

  expect(achievementsList).not.toBeNull();
  expect(achievementsList).toContainElement(firstAchievement.closest('li'));
  expect(achievementsList).toHaveTextContent(
    resumeData.work[0].Achievements.join('')
  );
});
