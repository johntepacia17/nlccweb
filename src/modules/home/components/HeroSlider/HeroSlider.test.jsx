import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderWithRouter } from '../../../../test/renderWithRouter';
import { SLIDES } from '../../data/slides';
import { HeroSlider } from './HeroSlider';

const heading = (slide) => screen.queryByRole('heading', { name: SLIDES[slide].title });
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
const wait = (ms) => act(() => vi.advanceTimersByTimeAsync(ms));

describe('HeroSlider', () => {
  afterEach(() => vi.useRealTimers());

  it('changes slides with the arrows and dots', async () => {
    renderWithRouter(<HeroSlider slides={SLIDES} />);
    expect(heading(0)).toBeInTheDocument();

    click('Next slide');
    expect(await screen.findByRole('heading', { name: SLIDES[1].title })).toBeInTheDocument();

    click('Show slide 3');
    expect(await screen.findByRole('heading', { name: SLIDES[2].title })).toBeInTheDocument();
  });

  it('advances on its own until paused', async () => {
    vi.useFakeTimers();
    renderWithRouter(<HeroSlider slides={SLIDES} />);
    const current = () =>
      screen.getAllByRole('button', { name: /Show slide/ }).findIndex((dot) => dot.ariaCurrent);

    await wait(6000);
    expect(current()).toBe(1);

    click('Pause');
    await wait(20000);
    expect(current()).toBe(1);
  });
});
