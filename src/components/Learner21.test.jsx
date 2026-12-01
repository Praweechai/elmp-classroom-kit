import { act, screen } from '@testing-library/react';

import { renderKit } from '../testUtils';
import { DISPLAY_KEY } from '../player/useDisplaySettings';
import { ClassroomShell3 } from './Shell3';
import { motionAllowed } from './Learner21';

// Kit 2.1 motion rules (doc 10 V-1.01): no motion without matchMedia, with the OS setting, or with "Reduce motion";
// dark mode button on the shell (same store as the player).

const setMotion = (reduce) => {
  window.matchMedia = jest.fn().mockImplementation((q) => ({
    matches: q.includes('reduce') ? reduce : false, media: q, addEventListener: jest.fn(), removeEventListener: jest.fn(),
  }));
};

afterEach(() => {
  delete window.matchMedia;
  window.localStorage.clear();
  jest.useRealTimers();
});

describe('motion rules', () => {
  it('motionAllowed: false without matchMedia, false with OS reduce, false inside data-motion=reduce, true otherwise', () => {
    expect(motionAllowed(document.body)).toBe(false);
    setMotion(true);
    expect(motionAllowed(document.body)).toBe(false);
    setMotion(false);
    expect(motionAllowed(document.body)).toBe(true);
    const wrap = document.createElement('div');
    wrap.setAttribute('data-motion', 'reduce');
    const inner = document.createElement('span');
    wrap.appendChild(inner);
    expect(motionAllowed(inner)).toBe(false);
  });
});

describe('Shell 3 display (dark mode removed, V-7.02)', () => {
  const links = { home: '#h', courses: '#c', signOut: '#o' };
  it('no dark mode button; the shell is always light', () => {
    const { container } = renderKit(<ClassroomShell3 current="home" title="My Learning" links={links}><p>x</p></ClassroomShell3>);
    expect(container.querySelector('.cls3-shell')).toHaveAttribute('data-theme', 'light');
    expect(screen.queryByRole('button', { name: 'Dark mode' })).toBeNull();
  });

  it('an old saved "dark" turns light; reduce motion still carried over from the player', () => {
    window.localStorage.setItem(DISPLAY_KEY, JSON.stringify({ theme: 'dark', reduceMotion: true }));
    const { container } = renderKit(<ClassroomShell3 current="home" title="My Learning" links={links}><p>x</p></ClassroomShell3>);
    const shell = container.querySelector('.cls3-shell');
    expect(shell).toHaveAttribute('data-theme', 'light');
    expect(shell).toHaveAttribute('data-motion', 'reduce');
  });

  it('hidden tab pauses loops (class on <html>)', () => {
    renderKit(<ClassroomShell3 current="home" title="My Learning" links={links}><p>x</p></ClassroomShell3>);
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    act(() => { document.dispatchEvent(new Event('visibilitychange')); });
    expect(document.documentElement).toHaveClass('cls-tab-hidden');
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    act(() => { document.dispatchEvent(new Event('visibilitychange')); });
    expect(document.documentElement).not.toHaveClass('cls-tab-hidden');
  });
});
