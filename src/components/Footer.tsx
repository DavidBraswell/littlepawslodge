
import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-sand px-6 py-8 text-center text-ink">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">

        {/* Location */}
        <section>
          <h2 className="font-heading text-2xl">
            Location
          </h2>

          <address className="mt-4 font-body not-italic">
            <p>Mobile, AL</p>
            <p className="mt-3">36609</p>
          </address>
        </section>

        {/* Social Media */}
        <section>
          <h2 className="font-heading text-2xl">
            Social Media
          </h2>

          <div className="mt-2 flex justify-center gap-5">
            <Link
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-colors hover:text-blush"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="0.5" fill="currentColor" />
              </svg>
            </Link>
            <Link
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transition-colors hover:text-blush"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
              </svg>
            </Link>
          </div>
        </section>

        {/* Contact */}
        <section>
          <h2 className="font-heading text-2xl">
            Contact
          </h2>

          <div className="mt-4 space-y-1 font-body">
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-blush">
                {site.email}
              </a>
            </p>

            <p>
              <a href={site.phoneHref} className="hover:text-blush">
                {site.phone}
              </a>
            </p>
          </div>
        </section>

      </div>
    </footer>
  );
}
