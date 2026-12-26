import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '../../../../test/renderWithRouter';
import { Header } from './Header';

describe('Header', () => {
  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Header />);
    const toggle = screen.getByRole('button', { name: 'Menu' });

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);
    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when the backdrop is clicked or focus leaves the header', async () => {
    const user = userEvent.setup();
    renderWithRouter(
      <>
        <Header />
        <button type="button">Outside</button>
      </>,
    );
    const toggle = screen.getByRole('button', { name: 'Menu' });

    await user.click(toggle);
    expect(document.body.style.overflow).toBe('hidden');
    await user.click(screen.getByTestId('menu-backdrop'));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(document.body.style.overflow).toBe('');

    await user.click(toggle);
    act(() => screen.getByRole('button', { name: 'Outside' }).focus());
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
