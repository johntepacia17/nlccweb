import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it } from 'vitest';
import { CHURCH } from '@modules/common/constants/church';
import { App } from './App';
import { renderWithRouter } from './test/renderWithRouter';

const findPageHeading = (name) => screen.findByRole('heading', { level: 1, name });

describe('App', () => {
  // Compile the lazy-loaded pages up front so the first test does not time out waiting.
  beforeAll(
    () =>
      Promise.all([
        import('@modules/home/HomePage'),
        import('@modules/about/AboutPage'),
        import('@modules/beliefs/BeliefsPage'),
        import('@modules/contact/ContactPage'),
        import('@modules/faith/FaithPage'),
      ]),
    60000,
  );

  it.each([
    ['/', 'Welcome to New Life'],
    ['/about', 'Who We Are'],
    ['/beliefs', 'Our Core Beliefs'],
    ['/contact', 'Plan Your Visit'],
    ['/statements-of-faith', 'Statements of Faith'],
    ['/nope', 'Page Not Found'],
  ])('renders %s', async (route, heading) => {
    renderWithRouter(<App />, route);
    expect(await findPageHeading(heading)).toBeInTheDocument();
  });

  it('navigates between pages and updates the title', async () => {
    const user = userEvent.setup();
    renderWithRouter(<App />);
    await findPageHeading('Welcome to New Life');

    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).queryByRole('link', { name: 'Beliefs' })).not.toBeInTheDocument();
    await user.click(within(nav).getByRole('link', { name: 'About' }));

    expect(await findPageHeading('Who We Are')).toBeInTheDocument();
    expect(document.title).toContain(CHURCH.name);
  });

  it.each(['/', '/contact'])('embeds the map on %s', async (route) => {
    renderWithRouter(<App />, route);
    expect(await screen.findByTitle(`Map to ${CHURCH.name}`)).toHaveAttribute(
      'src',
      CHURCH.mapEmbedUrl,
    );
  });

  it('links to the map and Facebook page from Contact', async () => {
    renderWithRouter(<App />, '/contact');

    expect(await screen.findByRole('link', { name: 'Open in Google Maps' })).toHaveAttribute(
      'href',
      CHURCH.mapUrl,
    );
    expect(screen.getByRole('link', { name: 'Message us on Facebook' })).toHaveAttribute(
      'href',
      CHURCH.facebookUrl,
    );
  });
});
