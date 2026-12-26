const PATHS = {
  exalt: 'M9 18V6l11-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM20 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
  engage:
    'M12.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M19 8v6M16 11h6',
  edify: 'M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5v13',
  equip:
    'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
  evangelize: 'M3 11l18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6',
  god: 'M12 2v20M6 8h12',
  members:
    'M12 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM3 19c0-3.5 2.5-5.5 6-5.5s6 2 6 5.5M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14c2.2.7 3.5 2.5 3.5 5',
  council: 'M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M3 10l9-6 9 6z',
  elders: 'M9 22V7a4 4 0 0 1 8 0c0 2-1.5 3-3 3',
  faith: 'M12 21v-9M12 12c0-4-3-6-8-6 0 5 3 7 8 6zM12 15c0-4 3-6 8-6 0 5-3 7-8 6z',
  pastor: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 21c0-4.5 3.5-7 8-7s8 2.5 8 7',
  admin: 'M8 4H6v17h12V4h-2M9 2.5h6v4H9zM9 12h6M9 16h4',
};

export function MinistryIcon({ id, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[id]} />
    </svg>
  );
}
