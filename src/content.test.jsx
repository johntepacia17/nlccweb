import { screen } from '@testing-library/react';
import { beforeAll, describe, expect, it } from 'vitest';
import { CORE_VALUES, SLOGAN, VISION } from '@modules/common/constants/identity';
import { CLASSES } from '@modules/common/constants/strategy';
import { MINISTRIES, OFFICES } from '@modules/about/data/structure';
import { App } from './App';
import { renderWithRouter } from './test/renderWithRouter';

const heading = (name) => screen.findByRole('heading', { name });

describe('church content', () => {
  beforeAll(
    () =>
      Promise.all([
        import('@modules/home/HomePage'),
        import('@modules/about/AboutPage'),
        import('@modules/contact/ContactPage'),
      ]),
    60000,
  );

  it('shows the vision, values, classes and structure on About', async () => {
    renderWithRouter(<App />, '/about');

    await heading('Organizational structure');
    expect(screen.getAllByText(VISION).length).toBeGreaterThan(0);
    CORE_VALUES.forEach(({ title }) =>
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument(),
    );
    CLASSES.forEach(({ number, name }) =>
      expect(screen.getByRole('heading', { name: `NLCC ${number} ${name}` })).toBeInTheDocument(),
    );
    [...OFFICES, ...MINISTRIES].forEach(({ title }) =>
      expect(screen.getAllByText(title, { selector: 'p' }).length).toBeGreaterThan(0),
    );
  });

  it('shows the mission and core values on Home', async () => {
    renderWithRouter(<App />, '/');

    await heading('Exalt God through…');
    expect(screen.getByText(SLOGAN)).toBeInTheDocument();
    CORE_VALUES.forEach(({ title }) =>
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument(),
    );
  });

  it('shows the four classes on Contact', async () => {
    renderWithRouter(<App />, '/contact');

    await heading('Your next steps');
    CLASSES.forEach(({ name }) =>
      expect(screen.getByRole('heading', { name })).toBeInTheDocument(),
    );
  });
});
