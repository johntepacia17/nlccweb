import { Footer } from '@modules/common/components/Footer';
import { Header } from '@modules/common/components/Header';

export function Layout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
