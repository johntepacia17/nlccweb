import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { STATEMENTS_OF_FAITH } from '../../data/statements';
import { StatementList } from './StatementList';

describe('StatementList', () => {
  it('shows every statement in order', () => {
    render(<StatementList statements={STATEMENTS_OF_FAITH} />);

    const items = screen.getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual(STATEMENTS_OF_FAITH);
  });

  it('handles an empty list', () => {
    render(<StatementList statements={[]} />);
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });
});
