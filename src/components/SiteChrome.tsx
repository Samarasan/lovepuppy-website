import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { disclaimers, footerExplore, navigation, type PageId } from '../content/lovepuppy';
import { SequenceNumber } from './SequenceNumber';

const logoSrc = '/assets/lovepuppy-logo.png';

export function SiteHeader({ active }: { active: PageId | null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand-lockup" to="/#home" aria-label="LovePuppy home">
          <img src={logoSrc} alt="" width="50" height="50" />
          <span className="brand-lockup__copy">
            <strong>LovePuppy</strong>
            <small>by GeneAura</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main">
          {navigation.map((item) => (
            <Link
              className={`desktop-nav__link${active === item.page ? ' is-active' : ''}`}
              to={`/#${item.page}`}
              aria-current={active === item.page ? 'page' : undefined}
              key={item.page}
            >
              {item.label}
              {active === item.page && <motion.span layoutId="active-nav" className="desktop-nav__indicator" />}
            </Link>
          ))}
        </nav>

        <Link className="header-cta" to="/#gut-test">
          <span>Explore gut testing</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? 'mobile-navigation' : undefined}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              className="mobile-nav-scrim"
              type="button"
              aria-label="Close navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {navigation.map((item, index) => (
                <Link
                  to={`/#${item.page}`}
                  aria-current={active === item.page ? 'page' : undefined}
                  key={item.page}
                  onClick={() => setMenuOpen(false)}
                  style={{ '--nav-index': index } as React.CSSProperties}
                >
                  <SequenceNumber className="mobile-nav__index">0{index + 1}</SequenceNumber>
                  <span>{item.label}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              ))}
              <p>More than love. It&apos;s science.</p>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link className="brand-lockup brand-lockup--footer" to="/#home" aria-label="LovePuppy home">
              <img src={logoSrc} alt="" width="54" height="54" loading="lazy" />
              <span className="brand-lockup__copy">
                <strong>LovePuppy</strong>
                <small>by GeneAura</small>
              </span>
            </Link>
            <p><strong>LovePuppy — More Than Love. It&apos;s Science.</strong></p>
            <p>A canine gut wellness initiative by GeneAura Private Limited.</p>
          </div>
          <div className="site-footer__column">
            <h2>Explore</h2>
            <ul>
              {footerExplore.map((item) => (
                <li key={item.page}>
                  <Link to={`/#${item.page}`}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-footer__column">
            <h2>LovePuppy</h2>
            <ul>
              {[
                ['About LovePuppy', 'about'],
                ['Gut Health Journal', 'journal'],
                ['For Veterinarians', 'vets'],
                ['Contact Us', 'contact'],
              ].map(([label, page]) => (
                <li key={page}><Link to={`/#${page}`}>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="site-footer__column site-footer__follow">
            <h2>Follow</h2>
            <p>Instagram<br />Facebook<br />LinkedIn<br />YouTube</p>
          </div>
        </div>
        <div className="site-footer__legal">
          <p>{disclaimers.short}</p>
          <p className="site-footer__copyright">
            <span>© 2026 GeneAura Private Limited</span>
            <span><Heart size={13} aria-hidden="true" /> Thoughtfully made for dogs</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function CookieNotice() {
  const [visible, setVisible] = useState(true);

  const dismiss = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          className="cookie-notice"
          role="status"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28 }}
        >
          <p>{disclaimers.cookie}</p>
          <button type="button" onClick={dismiss}>Got it</button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
