import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-primary text-on-primary">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin pt-space-xl pb-space-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg mb-space-xl">
          <div className="md:col-span-5 flex flex-col gap-space-sm">
            <Link to="/" className="flex items-center gap-space-sm w-fit">
              <img
                alt="Masala Tapri Logo Icon"
                className="h-8 w-auto object-contain"
                src="/images/logo-icon.png"
              />
              <span className="font-headline-md text-headline-md tracking-tight text-on-primary">
                Masala Tapri
              </span>
            </Link>
            <p className="font-body-md text-body-md text-on-primary/80 italic">
              Chai, brewed the slow way.
            </p>
            <p className="font-body-sm text-body-sm text-on-primary/70 mt-space-xs max-w-sm">
              Handcrafted authentic street-corner kulhad chai, infused with
              fresh crushed ginger and small-batch spices.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-space-xs">
            <span className="font-label-lg text-label-lg text-secondary-fixed mb-space-xs">
              The Stall
            </span>
            <p className="font-body-sm text-body-sm text-on-primary/80">
              12 Station Road, Your City
            </p>
            <a
              href="tel:+919876543210"
              className="font-body-sm text-body-sm text-on-primary/80 hover:text-secondary-fixed-dim transition-colors"
            >
              +91 98765 43210
            </a>
            <a
              href="mailto:hello@masalatapri.example"
              className="font-body-sm text-body-sm text-on-primary/80 hover:text-secondary-fixed-dim transition-colors"
            >
              hello@masalatapri.example
            </a>
          </div>

          <div className="md:col-span-2 flex flex-col gap-space-xs">
            <span className="font-label-lg text-label-lg text-secondary-fixed mb-space-xs">
              Quick Links
            </span>
            <nav aria-label="Footer navigation" className="flex flex-col gap-space-xs">
              <Link
                className="font-body-sm text-body-sm text-on-primary/80 hover:text-secondary-fixed-dim transition-colors"
                to="/"
              >
                Home
              </Link>
              <Link
                className="font-body-sm text-body-sm text-on-primary/80 hover:text-secondary-fixed-dim transition-colors"
                to="/menu"
              >
                Menu
              </Link>
              <Link
                className="font-body-sm text-body-sm text-on-primary/80 hover:text-secondary-fixed-dim transition-colors"
                to="/about"
              >
                About
              </Link>
              <Link
                className="font-body-sm text-body-sm text-on-primary/80 hover:text-secondary-fixed-dim transition-colors"
                to="/contact"
              >
                Contact
              </Link>
            </nav>
          </div>

          <div className="md:col-span-2 flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg text-secondary-fixed mb-space-xs">
              Connect
            </span>
            <div className="flex items-center gap-space-sm">
              <a
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-on-primary hover:bg-secondary-container hover:text-on-secondary-fixed transition-colors"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="w-4 h-4 stroke-current fill-none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect height="20" rx="5" ry="5" width="20" x="2" y="2" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-on-primary hover:bg-secondary-container hover:text-on-secondary-fixed transition-colors"
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="w-4 h-4 stroke-current fill-none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-on-primary hover:bg-secondary-container hover:text-on-secondary-fixed transition-colors"
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="w-4 h-4 stroke-current fill-none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-space-md border-t border-dashed border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-space-sm text-center sm:text-left">
          <p className="font-body-sm text-body-sm text-on-primary/70">
            Made with love and a lot of ginger.
          </p>
          <p className="font-body-sm text-body-sm text-on-primary/70">
            © 2025 Masala Tapri. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
