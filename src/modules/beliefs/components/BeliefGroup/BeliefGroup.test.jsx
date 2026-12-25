import { render, screen, waitForElementToBeRemoved } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BAPTIST_DISTINCTIVES, CORE_DOCTRINES } from '../../data/beliefs';
import { BeliefGroup } from './BeliefGroup';

const beliefs = [...CORE_DOCTRINES, ...BAPTIST_DISTINCTIVES];

describe('BeliefGroup', () => {
  it('lists every belief', () => {
    render(<BeliefGroup beliefs={beliefs} />);
    beliefs.forEach(({ title }) => {
      expect(screen.getByRole('button', { name: title })).toBeInTheDocument();
    });
  });

  it('keeps one belief open at a time', async () => {
    const user = userEvent.setup();
    const [first, second] = beliefs;
    render(<BeliefGroup beliefs={[first, second]} />);

    await user.click(screen.getByRole('button', { name: first.title }));
    expect(screen.getByText(first.text)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: second.title }));
    expect(screen.getByText(second.text)).toBeInTheDocument();
    if (screen.queryByText(first.text)) {
      await waitForElementToBeRemoved(() => screen.queryByText(first.text));
    }

    await user.click(screen.getByRole('button', { name: second.title }));
    expect(screen.getByRole('button', { name: second.title })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('handles an empty list', () => {
    render(<BeliefGroup beliefs={[]} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
