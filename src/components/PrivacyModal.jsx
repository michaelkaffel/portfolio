import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Privacy & Accessibility modal, ported from downbyriverdev.
// A native <dialog> (focus trap, Esc to close, inert page behind) opened by any
// link to #privacy, including a direct visit to michaelkaffel.com/#privacy.
// Copy drafted 2026-12-15 from how the site works: Vercel hosting, cookieless
// Vercel Web Analytics, EmailJS contact form. No cookies, so no cookie banner.
// Not legal advice. If a service is added or removed, update this copy and the date.

const HASH = '#privacy';

const ExternalLink = ({ href, children }) => (
    <a href={href} target='_blank' rel='noreferrer' className='text-link underline hover:text-link-hover'>
        {children}
        <span className='sr-only'> (opens in a new tab)</span>
    </a>
);

const MailLink = ({ subject }) => (
    <a
        href={`mailto:michaeldkaffel@gmail.com?subject=${encodeURIComponent(subject)}`}
        className='text-link underline hover:text-link-hover'
    >
        michaeldkaffel@gmail.com
    </a>
);

const PrivacyModal = () => {
    const dialogRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();

    // open whenever the URL hash is #privacy; close if it goes away (browser Back)
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (location.hash === HASH && !dialog.open) dialog.showModal();
        else if (location.hash !== HASH && dialog.open) dialog.close();
    }, [location.hash]);

    // drop the hash on close (button, backdrop or Esc) so a reload doesn't reopen it
    const handleClose = () => {
        if (window.location.hash === HASH) {
            navigate({ pathname: location.pathname, search: location.search }, { replace: true });
        }
    };

    const close = () => dialogRef.current?.close();

    return (
        <dialog
            ref={dialogRef}
            id='privacy'
            aria-labelledby='privacy-title'
            onClose={handleClose}
            onClick={(e) => { if (e.target === dialogRef.current) close(); }}
            className='privacy-modal m-auto w-[min(40rem,calc(100%-2rem))] max-h-[min(85vh,85dvh)] p-0 rounded-xl overflow-hidden bg-surface-card text-ink-body shadow-2xl backdrop:bg-[rgba(22,50,62,0.55)]'
        >
            <div className='flex items-center justify-between gap-3 pl-7 pr-4 pt-4 pb-3 border-b border-line'>
                <h2 id='privacy-title' className='text-2xl font-bold text-ink-heading'>
                    Privacy &amp; Accessibility
                </h2>
                <button
                    type='button'
                    onClick={close}
                    aria-label='Close'
                    className='grid place-items-center w-11 h-11 shrink-0 rounded-full text-ink-heading hover:bg-surface-hover transition-colors'
                >
                    <svg viewBox='0 0 24 24' aria-hidden='true' focusable='false' className='w-[22px] h-[22px]' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round'>
                        <path d='M6 6l12 12M18 6 6 18' />
                    </svg>
                </button>
            </div>

            <div className='overflow-y-auto overscroll-contain px-7 pt-4 pb-7 text-sm leading-relaxed flex flex-col gap-4'>
                <p className='text-xs text-ink-muted font-mono'>Last updated: December 15, 2026</p>

                <h3 className='text-link font-semibold font-mono text-sm uppercase tracking-widest'>Privacy</h3>
                <p>
                    This site collects as little as possible. It sets no cookies, and I never sell your
                    information or use it for advertising.
                </p>
                <ul className='flex flex-col gap-3 list-disc pl-5 marker:text-link'>
                    <li>
                        <strong className='text-ink-heading'>Analytics.</strong> The site uses{' '}
                        <ExternalLink href='https://vercel.com/docs/analytics/privacy-policy'>Vercel Web Analytics</ExternalLink>{' '}
                        to count visits: pages viewed, the referring site, approximate location, and device
                        and browser type. It uses no cookies and doesn&apos;t identify you personally. Visits
                        are told apart with an anonymous code that is discarded after 24 hours.
                    </li>
                    <li>
                        <strong className='text-ink-heading'>Contact form.</strong> Messages you send through
                        the contact form are delivered to my email by{' '}
                        <ExternalLink href='https://www.emailjs.com/legal/privacy-policy/'>EmailJS</ExternalLink>.
                        I keep your message, name and email address so I can reply.
                    </li>
                    <li>
                        <strong className='text-ink-heading'>Email.</strong> If you email me directly, I keep
                        the message and your address so I can reply.
                    </li>
                    <li>
                        <strong className='text-ink-heading'>Hosting.</strong> The site is hosted on{' '}
                        <ExternalLink href='https://vercel.com/legal/privacy-policy'>Vercel</ExternalLink>,
                        which processes basic technical information such as your IP address to deliver pages
                        and protect the site.
                    </li>
                </ul>
                <p>
                    To see, correct or delete the information I hold about you, email{' '}
                    <MailLink subject='Privacy request' />.
                </p>

                <h3 className='text-link font-semibold font-mono text-sm uppercase tracking-widest pt-2'>Accessibility</h3>
                <p>
                    I want everyone to be able to use this site. It aims to meet the Web Content
                    Accessibility Guidelines (WCAG) 2.2 at level AA: readable color contrast, full keyboard
                    navigation, and screen reader support.
                </p>
                <p>
                    If anything is hard to use, please let me know at <MailLink subject='Accessibility' />{' '}
                    and I&apos;ll fix it or help you another way.
                </p>
            </div>
        </dialog>
    );
};

export default PrivacyModal;
