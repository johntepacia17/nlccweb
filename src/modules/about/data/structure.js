// The church's organization chart. x, y (box center), w and h place each box on the
// wide-screen chart, which is CANVAS units in size.
export const CANVAS = { width: 1000, height: 940 };

// `level` sets the order in which the boxes appear.
export const OFFICES = [
  { id: 'god', title: 'God', level: 0, x: 500, y: 38, w: 150, h: 62 },
  { id: 'members', title: 'Active Regular Members', level: 1, x: 500, y: 140, w: 250, h: 84 },
  { id: 'council', title: 'Church Council', level: 2, x: 500, y: 265, w: 180, h: 90 },
  {
    id: 'elders',
    title: 'Council of Elders / Pastor',
    note: 'Linked to the Church Council, Senior Pastor and ministries',
    level: 2,
    x: 265,
    y: 265,
    w: 190,
    h: 100,
  },
  {
    id: 'faith',
    title: 'Faith Projects',
    note: 'Branches from the Church Council',
    level: 3,
    x: 755,
    y: 352,
    w: 180,
    h: 72,
  },
  { id: 'pastor', title: 'Senior Pastor', level: 4, x: 500, y: 440, w: 180, h: 88 },
  {
    id: 'admin',
    title: 'Admin',
    note: 'Branches from the Senior Pastor',
    level: 5,
    x: 735,
    y: 548,
    w: 160,
    h: 72,
  },
];

export const MINISTRIES = ['Exalt', 'Engage', 'Edify', 'Equip', 'Evangelize'].map(
  (title, index) => ({
    id: title.toLowerCase(),
    title,
    level: 6,
    x: 190 + index * 155,
    y: 738,
    w: 132,
    h: 92,
  }),
);

export const CONNECTORS = [
  { style: 'solid', d: 'M500 140 V660' },
  { style: 'solid', d: 'M265 265 H500' },
  { style: 'solid', d: 'M500 352 H755' },
  { style: 'solid', d: 'M500 548 H735' },
  { style: 'solid', d: 'M190 738 V660 H810 V738 M345 660 V738 M500 660 V738 M655 660 V738' },
  { style: 'dashed', d: 'M325 265 V440 H500' },
  {
    style: 'faint',
    d: 'M222 265 V682 M155 738 V682 H775 V738 M310 682 V738 M465 682 V738 M620 682 V738',
  },
];
