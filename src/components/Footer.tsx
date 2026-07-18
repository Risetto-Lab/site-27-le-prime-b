import Link from "next/link";
import Wordmark from "./Wordmark";
import {
  LEGAL_NAME,
  COMPANIES_HOUSE_NUMBER,
  CONTACT_EMAIL,
  SOCIAL_LINKS,
  NAV_LINKS,
} from "@/content/site";

function PinterestIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.63 7.86 6.35 9.32-.09-.79-.17-2.01.03-2.88.19-.79 1.22-5.02 1.22-5.02s-.31-.63-.31-1.55c0-1.45.84-2.54 1.89-2.54.89 0 1.32.67 1.32 1.47 0 .89-.57 2.23-.86 3.47-.24 1.03.52 1.88 1.55 1.88 1.86 0 3.29-1.96 3.29-4.78 0-2.5-1.8-4.25-4.36-4.25-2.97 0-4.71 2.23-4.71 4.53 0 .9.35 1.86.78 2.38.09.1.1.2.07.3-.08.32-.25 1.03-.29 1.17-.04.19-.15.23-.35.14-1.3-.61-2.11-2.51-2.11-4.04 0-3.29 2.39-6.31 6.9-6.31 3.62 0 6.44 2.58 6.44 6.03 0 3.6-2.27 6.49-5.42 6.49-1.06 0-2.06-.55-2.4-1.2l-.65 2.49c-.24.91-.87 2.05-1.3 2.75.98.3 2.02.46 3.1.46 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-[color:var(--color-hairline)]/40 bg-[color:var(--color-primary)] text-[color:var(--color-background)]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-2">
            <Wordmark variant="light" />
            <p className="mt-4 max-w-sm text-sm text-[color:var(--color-background)]/70">
              A new kind of rental home, built slowly and properly by people
              who plan to live in one themselves.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent-bright)]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[color:var(--color-background)]/80 hover:text-[color:var(--color-accent)]">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guide" className="text-[color:var(--color-background)]/80 hover:text-[color:var(--color-accent)]">
                  Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent-bright)]">
              Contact
            </h2>
            <p className="mt-4 text-sm text-[color:var(--color-background)]/80">
              <a href={`mailto:${CONTACT_EMAIL}`} className="break-words hover:text-[color:var(--color-accent)]">
                {CONTACT_EMAIL}
              </a>
            </p>
            <div className="mt-5 flex items-center gap-4">
              {/* TODO: replace with real handle */}
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (placeholder, not yet a confirmed account)"
                className="text-[color:var(--color-background)]/80 hover:text-[color:var(--color-accent)]"
              >
                <InstagramIcon />
              </a>
              {/* TODO: replace with real handle */}
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook (placeholder, not yet a confirmed account)"
                className="text-[color:var(--color-background)]/80 hover:text-[color:var(--color-accent)]"
              >
                <FacebookIcon />
              </a>
              {/* TODO: replace with real handle */}
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (placeholder, not yet a confirmed account)"
                className="text-[color:var(--color-background)]/80 hover:text-[color:var(--color-accent)]"
              >
                <LinkedInIcon />
              </a>
              {/* TODO: replace with real handle */}
              <a
                href={SOCIAL_LINKS.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest (placeholder, not yet a confirmed account)"
                className="text-[color:var(--color-background)]/80 hover:text-[color:var(--color-accent)]"
              >
                <PinterestIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[color:var(--color-background)]/15 pt-6 text-xs text-[color:var(--color-background)]/60">
          <p>
            {LEGAL_NAME} · Registered in England and Wales · Companies House
            number {COMPANIES_HOUSE_NUMBER}
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {LEGAL_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
