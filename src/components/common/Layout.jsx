import CustomCursor from './CustomCursor';
import Footer from './Footer';
import Navbar from './Navbar';
import NeuralBackground from './NeuralBackground';
import PortfolioChatbot from './PortfolioChatbot';
import Preloader from './Preloader';
import ScrollToTop from './ScrollToTop';

/**
 * Shared application shell wrapping preloader, ambient backdrop,
 * custom cursor, navbar, page content, AI chatbot, and footer.
 */
export default function Layout({ children }) {
  return (
    <>
      <Preloader />
      <ScrollToTop />
      <CustomCursor />

      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-backdrop__grid" />
        <div className="ambient-backdrop__orb ambient-backdrop__orb--one" />
        <div className="ambient-backdrop__orb ambient-backdrop__orb--two" />
      </div>
      <NeuralBackground />

      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>{children}</main>
      <PortfolioChatbot />
      <Footer />
    </>
  );
}
