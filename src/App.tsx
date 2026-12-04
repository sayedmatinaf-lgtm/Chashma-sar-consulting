import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PageRoute, SITE_CONTENT } from './data/content';
import { NavigationContext, routePath } from './components/RouteLink';
import { useViewportMotion } from './components/useViewportMotion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { DetailModal, ModalState } from './components/DetailModal';
import { HomePage, ProposalRequest } from './pages/HomePage';
import { SubpageView } from './pages/Subpages';

function getRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/services') return 'services';
  if (clean === '/team') return 'team';
  if (clean === '/projects') return 'projects';
  if (clean === '/platform') return 'platform';
  if (clean === '/training') return 'training';
  if (clean === '/bulletins') return 'bulletins';
  if (clean === '/digital-solutions') return 'digital-solutions';
  if (clean === '/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined'
      ? getRouteFromPath(window.location.pathname)
      : 'home',
  );
  const [navigation, setNavigation] = useState(() => ({
    hash: typeof window === 'undefined' ? '' : window.location.hash,
    scrollToTop: false,
  }));
  const [modal, setModal] = useState<ModalState>(null);
  const [proposalRequest, setProposalRequest] =
    useState<ProposalRequest | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  const proposalNonceRef = useRef(0);

  const content = SITE_CONTENT;
  useViewportMotion(mainRef, activeRoute);

  // Ensure document metadata stays English LTR
  useEffect(() => {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'en';
    document.title =
      'Chashma-Sar Consulting | Climate, Water & Disaster Risk Intelligence for Afghanistan';
  }, []);

  // Listen to browser Back/Forward
  useEffect(() => {
    const onPopState = () => {
      setActiveRoute(getRouteFromPath(window.location.pathname));
      setNavigation({ hash: window.location.hash, scrollToTop: false });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useLayoutEffect(() => {
    if (navigation.hash) {
      let id: string;
      try {
        id = decodeURIComponent(navigation.hash.slice(1));
      } catch {
        return;
      }
      const section = document.getElementById(id);
      const heading = section?.querySelector<HTMLElement>('h1, h2, h3') ?? section;
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
        section?.scrollIntoView({ block: 'start' });
      }
    } else if (navigation.scrollToTop) {
      const heading = mainRef.current?.querySelector('h1');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [navigation]);

  const handleNavigate = useCallback((route: PageRoute, anchor?: string) => {
    const hash = anchor ? '#' + encodeURIComponent(anchor) : '';
    const target = routePath(route) + hash;
    if (window.location.pathname + window.location.search + window.location.hash !== target) {
      window.history.pushState({}, '', target);
    }
    if (route !== 'contact' && (route !== 'home' || !anchor)) {
      setProposalRequest(null);
    }
    setActiveRoute(route);
    setNavigation({ hash, scrollToTop: !anchor });
  }, []);

  const handleRequestProposal = useCallback(
    (topic: string) => {
      proposalNonceRef.current += 1;
      setProposalRequest({ topic, nonce: proposalNonceRef.current });
      handleNavigate('contact');
    },
    [handleNavigate],
  );

  return (
    <NavigationContext.Provider value={handleNavigate}>
      <div className="min-h-screen flex flex-col bg-[#F3F9F7] text-[#0C2340]">
        <Header
          content={content}
          activeRoute={activeRoute}
        />

        <main ref={mainRef} className="flex-1">
          {activeRoute !== 'home' ? (
            <SubpageView
              route={activeRoute}
              content={content}
              onRequestContact={handleRequestProposal}
              proposalRequest={proposalRequest}
            />
          ) : (
            <HomePage
              content={content}
              onRequestProposal={handleRequestProposal}
              onSelectService={(service, openingCard) =>
                setModal({ type: 'service', service, openingCard })
              }
              onSelectProject={(project, openingCard) =>
                setModal({ type: 'project', project, openingCard })
              }
              proposalRequest={proposalRequest}
            />
          )}
        </main>

        <Footer content={content} />

        <DetailModal
          modal={modal}
          content={content}
          onClose={() => setModal(null)}
          onRequestProposal={handleRequestProposal}
        />
      </div>
    </NavigationContext.Provider>
  );
}
