import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="w-full max-w-[1100px] mx-auto px-margin-mobile md:px-margin py-16">
      <div className="bg-surface-container-lowest rounded-[16px] p-8 sm:p-14 shadow-sm text-center flex flex-col items-center gap-6">
        <div className="w-28 h-28 rounded-full bg-surface-container flex items-center justify-center p-4">
          <img
            src="/images/clay-kulhad.png"
            alt="Terracotta Kulhad"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="inline-flex items-center gap-2 bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm px-3.5 py-1 rounded-full uppercase tracking-wider">
          404 · Page Not Found
        </div>

        <h1 className="font-headline-xl text-headline-xl-mobile sm:text-headline-xl text-primary font-extrabold tracking-tight">
          This kettle is empty.
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md leading-relaxed">
          We couldn’t find the page you were looking for. Head back to the main
          stall or explore today’s fresh chai menu.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-secondary-container text-on-secondary-fixed font-label-lg text-label-lg px-7 py-3.5 rounded-full hover:bg-secondary-fixed-dim transition-all shadow-sm"
          >
            Back to Home
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center justify-center bg-primary-container text-on-primary font-label-lg text-label-lg px-7 py-3.5 rounded-full hover:bg-primary transition-all shadow-sm"
          >
            See the Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
