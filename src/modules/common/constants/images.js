// Options for hero headers: `position` sets the crop, `clearTop` lightens the overlay at the top.
const image = (file, alt, options) => ({
  src: `${import.meta.env.BASE_URL}images/${file}`,
  alt,
  ...options,
});

// Sources are listed in public/images/CREDITS.md. The logo is the church's own;
// the rest are stock photos to replace with church photos.
export const IMAGES = {
  logo: image('logo.jpg', 'New Life Community Church logo'),
  worship: image('worship.jpg', 'People standing in worship, one with a raised hand'),
  bible: image('bible.jpg', 'A Holy Bible, New International Version, seen from the spine', {
    position: 'center 85%',
    clearTop: true,
  }),
  gathering: image('gathering.jpg', 'A small congregation seated around a choir'),
  pews: image('pews.jpg', 'Wooden church pews with worshippers holding books'),
  pulpit: image('pulpit.jpg', 'An open Bible on a white pulpit facing a seated group'),
  hills: image('hills.jpg', 'Mountain ridges in soft morning light'),
};
