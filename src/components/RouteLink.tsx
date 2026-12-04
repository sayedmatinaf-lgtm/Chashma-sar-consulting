import { AnchorHTMLAttributes, createContext, useContext } from 'react';
import { PageRoute } from '../data/content';

export const NavigationContext = createContext<
  ((route: PageRoute, anchor?: string) => void) | null
>(null);

export function routePath(route: PageRoute) {
  return route === 'home' ? '/' : '/' + route;
}

interface RouteLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  route: PageRoute;
  anchor?: string;
}

export function RouteLink({ route, anchor, onClick, ...props }: RouteLinkProps) {
  const navigate = useContext(NavigationContext);

  return (
    <a
      {...props}
      href={routePath(route) + (anchor ? '#' + encodeURIComponent(anchor) : '')}
      onClick={(event) => {
        if (
          event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
        ) return;
        onClick?.(event);
        if (!navigate || event.defaultPrevented) return;
        event.preventDefault();
        navigate(route, anchor);
      }}
    />
  );
}
