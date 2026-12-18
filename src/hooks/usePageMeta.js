import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Keep these in sync with the <title> and description in index.html.
const SITE = 'Michael Kaffel';
const ORIGIN = 'https://michaelkaffel.com';
const DEFAULT_TITLE = 'Michael Kaffel | Web Designer & Developer, Port Angeles WA';
const DEFAULT_DESCRIPTION =
    'Web designer and developer in Port Angeles, WA. Websites for small businesses like Pink Pony Cafe and Mountain Medicine Massage, plus full-stack and QA work.';

// Returns the <head> element matching `selector`, creating it from `attrs` if missing.
const headTag = (tag, selector, attrs) => {
    let el = document.head.querySelector(selector);
    if (!el) {
        el = document.createElement(tag);
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
        document.head.appendChild(el);
    }
    return el;
};

/*
 * Sets the page's title, meta description and canonical URL in the browser.
 * Google renders JavaScript and reads these; link-preview crawlers don't, so they
 * only ever see the defaults in index.html.
 * noindex: for the 404 page, which Vercel's SPA rewrite serves with status 200.
 */
const usePageMeta = ({ title, description = DEFAULT_DESCRIPTION, noindex = false } = {}) => {
    const { pathname } = useLocation();

    useEffect(() => {
        document.title = title ? `${title} | ${SITE}` : DEFAULT_TITLE;
        headTag('meta', 'meta[name="description"]', { name: 'description' })
            .setAttribute('content', description);

        const canonical = headTag('link', 'link[rel="canonical"]', { rel: 'canonical' });
        const robots = headTag('meta', 'meta[name="robots"]', { name: 'robots' });
        if (noindex) {
            canonical.remove();
            robots.setAttribute('content', 'noindex');
        } else {
            canonical.setAttribute('href', ORIGIN + (pathname.replace(/\/+$/, '') || '/'));
            robots.setAttribute('content', 'max-image-preview:large');
        }
    }, [title, description, noindex, pathname]);
};

export default usePageMeta;
