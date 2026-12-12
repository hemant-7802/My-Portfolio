import CustomCursor from './CustomCursor';
import Footer from './Footer';
import Navbar from './Navbar';
import ScrollToTop from './ScrollToTop';

/**
 * Shared application shell wrapping ambient 3D background,
 * custom cursor, sticky glass navbar, page content, and footer.
 */
export default function Layout({ children }) {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />

      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-backdrop__grid" />
        <div className="ambient-backdrop__orb ambient-backdrop__orb--one" />
        <div className="ambient-backdrop__orb ambient-backdrop__orb--two" />
      </div>

      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>{children}</main>
      <Footer />
    </>
  );
}
