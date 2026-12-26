// Sets --accent and --on-accent (readable text on it) for a ministry; see tokens.css.
export const ministryColors = (id) => ({
  '--accent': `var(--${id})`,
  '--on-accent': `var(--on-${id}, var(--white))`,
});
