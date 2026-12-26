import { Button } from '@modules/common/components/Button';
import { PageHero } from '@modules/common/components/PageHero';
import { IMAGES } from '@modules/common/constants/images';
import { useDocumentTitle } from '@modules/common/hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <PageHero
      eyebrow="404"
      title="Page Not Found"
      intro="The page you are looking for does not exist."
      image={IMAGES.hills}
    >
      <Button to="/">Back to home</Button>
    </PageHero>
  );
}
