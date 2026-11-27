import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchMenuItems, fetchTestimonials } from '../services/api';

const HOW_IT_IS_MADE_STEPS = [
  {
    number: '01',
    title: 'Grind the spices',
    description:
      'Fresh ginger crushed in mortar-pestle with whole green cardamoms and cloves every morning.',
  },
  {
    number: '02',
    title: 'Boil the water and leaf',
    description:
      'CTC Assam garden leaf brewed at rolling boil until deep copper red.',
  },
  {
    number: '03',
    title: 'Add milk and sugar',
    description:
      'Rich milk added and boiled together three full times for a velvety texture.',
  },
  {
    number: '04',
    title: 'Strain and pour',
    description:
      'Strained through fine cloth directly into hot glasses or terracotta kulhads.',
  },
];

function getStallStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 6 = Sat
  const hour = now.getHours() + now.getMinutes() / 60;

  if (day === 0) {
    if (hour >= 8 && hour < 23) {
      return { isOpen: true, label: 'Open now until 11:00 pm' };
    }
    return { isOpen: false, label: 'Closed · Opens Sun 8:00 am' };
  }
  if (day === 6) {
    if (hour >= 7 && hour < 23) {
      return { isOpen: true, label: 'Open now until 11:00 pm' };
    }
    return { isOpen: false, label: 'Closed · Opens 7:00 am' };
  }
  if (hour >= 7 && hour < 22) {
    return { isOpen: true, label: 'Open now until 10:00 pm' };
  }
  return { isOpen: false, label: 'Closed · Opens 7:00 am' };
}

export default function HomePage() {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState('');

  const [testimonials, setTestimonials] = useState([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);
  const [testimonialsError, setTestimonialsError] = useState('');

  const stallStatus = useMemo(() => getStallStatus(), []);

  const loadFeaturedMenu = useCallback(async () => {
    setMenuLoading(true);
    setMenuError('');
    try {
      const response = await fetchMenuItems({ featured: true });
      setFeaturedItems(response.data || []);
    } catch (err) {
      setMenuError(err.message || 'Could not load featured items right now.');
    } finally {
      setMenuLoading(false);
    }
  }, []);

  const loadTestimonials = useCallback(async () => {
    setTestimonialsLoading(true);
    setTestimonialsError('');
    try {
      const response = await fetchTestimonials();
      setTestimonials(response.data || []);
    } catch (err) {
      setTestimonialsError(
        err.message || 'Could not load customer reviews right now.'
      );
    } finally {
      setTestimonialsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeaturedMenu();
    loadTestimonials();
  }, [loadFeaturedMenu, loadTestimonials]);

  const scrollToHours = (e) => {
    e.preventDefault();
    const el = document.getElementById('hours');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="w-full bg-primary-container text-on-primary py-space-xl md:py-24 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-tertiary-container/30 blur-3xl pointer-events-none" />
        <div className="max-w-[1100px] mx-auto px-margin-mobile md:px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-space-xl items-center">
            {/* Left Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start gap-space-md">
              <div className="inline-flex items-center gap-2 bg-tertiary-container text-tertiary-fixed font-label-sm text-label-sm px-3.5 py-1.5 rounded-full shadow-sm">
                <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim animate-pulse" />
                Authentic Slow-Brewed Chai
              </div>

              <h1 className="font-headline-xl text-[44px] sm:text-[56px] lg:text-[72px] leading-[1.05] tracking-tight font-extrabold text-on-primary">
                Chai, brewed <br className="hidden sm:block" />
                the slow way.
              </h1>

              <p className="font-body-lg text-body-lg text-on-primary/90 max-w-xl leading-relaxed">
                Masala Tapri is a small tea shop serving freshly ground spices,
                loose-leaf assam and clay-cup chai from 7 in the morning until
                the last customer leaves.
              </p>

              <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                <Link
                  className="inline-flex items-center justify-center bg-secondary-container text-on-secondary-fixed font-label-lg text-label-lg px-7 py-3.5 rounded-full hover:bg-secondary-fixed-dim transition-all shadow-md active:scale-95 focus:outline-none focus:ring-[3px] focus:ring-secondary-container focus:ring-offset-2 focus:ring-offset-primary-container"
                  to="/menu"
                >
                  See the menu
                </Link>
                <a
                  className="inline-flex items-center justify-center bg-transparent text-on-primary border-2 border-surface/80 font-label-lg text-label-lg px-7 py-3 rounded-full hover:bg-surface/10 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  href="#hours"
                  onClick={scrollToHours}
                >
                  Find us
                </a>
              </div>

              <div className="mt-space-sm pt-space-sm w-full">
                <div className="inline-flex flex-wrap items-center gap-y-2 gap-x-4 sm:gap-x-6 px-4 py-2.5 rounded-full bg-surface-container-highest/20 backdrop-blur-sm text-on-primary/90 font-label-md text-label-md text-xs sm:text-sm">
                  <Link
                    to="/contact?topic=bulk"
                    className="flex items-center gap-2 hover:text-secondary-fixed transition-colors"
                  >
                    <span className="material-symbols-outlined text-secondary-container text-[18px]">
                      business_center
                    </span>
                    <span>Office orders</span>
                  </Link>
                  <span className="text-on-primary/30 hidden sm:inline">•</span>
                  <Link
                    to="/contact?topic=event"
                    className="flex items-center gap-2 hover:text-secondary-fixed transition-colors"
                  >
                    <span className="material-symbols-outlined text-secondary-container text-[18px]">
                      celebration
                    </span>
                    <span>Event catering</span>
                  </Link>
                  <span className="text-on-primary/30 hidden sm:inline">•</span>
                  <Link
                    to="/menu?category=chai"
                    className="flex items-center gap-2 hover:text-secondary-fixed transition-colors"
                  >
                    <span className="material-symbols-outlined text-secondary-container text-[18px]">
                      local_cafe
                    </span>
                    <span>1-litre flasks</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column (5 cols) - Flat Vector Chai Glass Illustration */}
            <div className="lg:col-span-5 flex justify-center items-center relative">
              <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
                <div className="absolute bottom-4 w-72 h-10 bg-on-primary-fixed/25 rounded-full blur-md" />
                <div className="absolute bottom-6 w-64 h-8 bg-surface-variant rounded-[100%] shadow-md flex items-center justify-center">
                  <div className="w-56 h-6 bg-surface-container-low rounded-[100%] border border-surface-container-highest/60" />
                </div>

                <div className="relative z-10 w-44 h-56 rounded-b-[24px] rounded-t-sm bg-gradient-to-b from-secondary-container/20 to-secondary-container/40 p-2 backdrop-blur-[2px] shadow-lg flex flex-col justify-end overflow-hidden">
                  <div className="absolute inset-0 flex justify-between px-3 pointer-events-none opacity-30">
                    <div className="w-[2px] h-full bg-surface-container-lowest" />
                    <div className="w-[2px] h-full bg-surface-container-lowest" />
                    <div className="w-[2px] h-full bg-surface-container-lowest" />
                    <div className="w-[2px] h-full bg-surface-container-lowest" />
                  </div>
                  <div className="w-full h-44 bg-gradient-to-t from-secondary to-secondary-container rounded-b-[18px] relative overflow-hidden shadow-inner">
                    <div className="w-full h-4 bg-secondary-fixed/90 rounded-t-full" />
                    <div className="absolute top-2 left-3 w-2 h-36 bg-surface-container-lowest/30 rounded-full" />
                  </div>
                </div>

                <div className="absolute top-4 z-20 flex gap-4 opacity-85">
                  <svg
                    className="w-6 h-16 text-secondary-fixed-dim animate-pulse"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    viewBox="0 0 24 64"
                  >
                    <path d="M12 60 C4 48 20 36 12 24 C4 12 18 4 12 0" />
                  </svg>
                  <svg
                    className="w-6 h-16 text-secondary-fixed animate-pulse delay-150"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="3"
                    viewBox="0 0 24 64"
                  >
                    <path d="M12 64 C20 50 4 38 12 24 C20 10 6 2 12 0" />
                  </svg>
                  <svg
                    className="w-6 h-16 text-secondary-fixed-dim animate-pulse delay-300"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    viewBox="0 0 24 64"
                  >
                    <path d="M12 60 C6 46 18 34 12 20 C6 8 16 2 12 0" />
                  </svg>
                </div>

                <div className="absolute top-20 -left-4 w-7 h-4 bg-tertiary-fixed-dim rounded-full rotate-[-25deg] shadow-sm flex items-center justify-center">
                  <div className="w-4 h-[1px] bg-tertiary/40" />
                </div>
                <div className="absolute top-24 -right-2 w-7 h-4 bg-tertiary-fixed-dim rounded-full rotate-[35deg] shadow-sm flex items-center justify-center">
                  <div className="w-4 h-[1px] bg-tertiary/40" />
                </div>
                <div className="absolute bottom-16 -left-6 w-3 h-3 rounded-full bg-secondary-fixed-dim" />
                <div className="absolute bottom-20 -right-4 w-3.5 h-3.5 rounded-full bg-secondary-container" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT PEOPLE ORDER FIRST */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1100px] mx-auto px-margin-mobile md:px-margin">
          <div className="mb-space-lg">
            <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface">
              What people order first
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Freshly made in small brass pots throughout the day.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-[10px] p-6 sm:p-8 shadow-sm">
            {menuLoading ? (
              <div className="flex flex-col gap-5 animate-pulse" aria-label="Loading featured menu items">
                {[1, 2, 3].map((idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="h-6 bg-surface-container-high rounded-full w-48" />
                      <div className="h-6 bg-surface-container-high rounded-full w-12" />
                    </div>
                    <div className="h-4 bg-surface-container rounded-full w-3/4" />
                    {idx < 3 && (
                      <div className="mt-5 border-b border-dashed border-outline-variant/50" />
                    )}
                  </div>
                ))}
              </div>
            ) : menuError ? (
              <div className="bg-error-container/20 rounded-lg p-6 text-center">
                <span className="material-symbols-outlined text-error text-[32px] mb-1">
                  wifi_tethering_off
                </span>
                <p className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
                  We could not load our popular items right now
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                  {menuError}
                </p>
                <button
                  type="button"
                  onClick={loadFeaturedMenu}
                  className="bg-secondary-container text-on-secondary-fixed font-label-md text-label-md px-5 py-2 rounded-full hover:bg-secondary-fixed-dim transition-colors shadow-sm inline-flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    refresh
                  </span>
                  Try again
                </button>
              </div>
            ) : featuredItems.length === 0 ? (
              <div className="bg-surface-container-low rounded-lg p-6 text-center">
                <p className="font-body-md text-on-surface-variant">
                  Fresh pots are simmering — view our full menu below.
                </p>
              </div>
            ) : (
              <>
                {featuredItems.map((item, idx) => (
                  <div key={item._id || item.slug || item.name}>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="font-headline-md text-headline-md text-on-surface font-bold">
                            {item.name}
                          </span>
                          {item.badge === 'Most ordered' && (
                            <span className="inline-flex items-center bg-tertiary-container text-tertiary-fixed text-xs font-semibold px-2.5 py-0.5 rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <span className="font-headline-md text-headline-md text-on-surface font-bold whitespace-nowrap">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                        {item.shortDescription || item.description}
                      </p>
                    </div>
                    {idx < featuredItems.length - 1 && (
                      <div className="my-5 border-b border-dashed border-outline-variant/50" />
                    )}
                  </div>
                ))}
              </>
            )}

            <div className="mt-6 pt-2">
              <Link
                className="font-label-lg text-label-lg text-secondary font-bold hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5 focus:outline-none focus:underline"
                to="/menu"
              >
                Explore our full menu{' '}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW ONE CUP IS MADE */}
      <section className="w-full bg-surface-container py-16">
        <div className="max-w-[1100px] mx-auto px-margin-mobile md:px-margin">
          <div className="mb-space-xl">
            <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface">
              How one cup is made
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              No shortcuts, no tea bags, no premix powders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
            {HOW_IT_IS_MADE_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col p-6 rounded-[10px] bg-surface-container-lowest shadow-sm"
              >
                <span className="font-headline-xl text-[40px] leading-tight font-extrabold text-tertiary-fixed-dim/90 mb-2">
                  {step.number}
                </span>
                <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-2">
                  {step.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT OUR CUSTOMERS SAY */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1100px] mx-auto px-margin-mobile md:px-margin">
          <div className="mb-space-lg">
            <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface">
              What our customers say
            </h2>
          </div>

          {testimonialsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg animate-pulse">
              {[1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-[10px] bg-surface-container-lowest shadow-sm flex flex-col gap-4"
                >
                  <div className="h-5 w-28 bg-surface-container-high rounded-full" />
                  <div className="h-4 w-full bg-surface-container rounded-full" />
                  <div className="h-4 w-5/6 bg-surface-container rounded-full" />
                  <div className="mt-4 pt-4 border-t border-dashed border-outline-variant/30">
                    <div className="h-4 w-32 bg-surface-container-high rounded-full mb-2" />
                    <div className="h-3 w-24 bg-surface-container rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : testimonialsError ? (
            <div className="bg-surface-container-lowest rounded-[10px] p-6 shadow-sm text-center">
              <p className="font-body-md text-on-surface-variant mb-3">
                {testimonialsError}
              </p>
              <button
                type="button"
                onClick={loadTestimonials}
                className="bg-secondary-container text-on-secondary-fixed font-label-md px-5 py-2 rounded-full hover:bg-secondary-fixed-dim transition-colors"
              >
                Reload reviews
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
              {testimonials.map((item) => (
                <div
                  key={item._id || item.authorName}
                  className="flex flex-col justify-between p-6 sm:p-7 rounded-[10px] bg-surface-container-lowest shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-1 text-secondary-container mb-4">
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="material-symbols-outlined material-symbols-filled text-[20px]"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-dashed border-outline-variant/30">
                    <span className="font-label-lg text-label-lg font-bold text-on-surface block">
                      {item.authorName}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {item.authorRole}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: OPEN EVERY DAY */}
      <section className="w-full bg-surface-container-low py-space-xl" id="hours">
        <div className="max-w-[1100px] mx-auto px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-[10px] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
                <h2 className="font-headline-md text-headline-md font-bold text-on-surface">
                  Open every day
                </h2>
                <div
                  className={`inline-flex items-center gap-2 font-label-md text-label-md px-3 py-1 rounded-full ${
                    stallStatus.isOpen
                      ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                      : 'bg-secondary-fixed text-on-secondary-fixed'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                      stallStatus.isOpen
                        ? 'bg-on-tertiary-fixed-variant'
                        : 'bg-secondary'
                    }`}
                  />
                  {stallStatus.label}
                </div>
              </div>

              <div className="flex flex-col gap-4 font-body-md text-body-md text-on-surface">
                <div className="flex items-center justify-between py-2 border-b border-dashed border-outline-variant/40">
                  <span className="font-semibold">Monday to Friday</span>
                  <span className="text-on-surface-variant">
                    7:00 am – 10:00 pm
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-dashed border-outline-variant/40">
                  <span className="font-semibold">Saturday</span>
                  <span className="text-on-surface-variant">
                    7:00 am – 11:00 pm
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="font-semibold">Sunday</span>
                  <span className="text-on-surface-variant">
                    8:00 am – 11:00 pm
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 flex items-center gap-3 text-on-surface-variant font-body-sm text-body-sm">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  pin_drop
                </span>
                <span>
                  12 Station Road, right opposite the vintage post office
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-space-sm">
              <div className="bg-surface-container-lowest rounded-[10px] p-5 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container/20 text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    coffee
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                    12 chai blends
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-snug">
                    From classic ginger-adrak to Kashmiri kahwa and saffron
                    doodh.
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-[10px] p-5 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-tertiary-container/10 text-on-tertiary-fixed-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    payments
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                    Under ₹100
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-snug">
                    Pocket-friendly rates so anyone can drop in twice a day
                    without hesitation.
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-[10px] p-5 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-container/15 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    takeout_dining
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                    Takeaway flasks
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-snug">
                    Vacuum flasks filled hot, or bring your own container for ₹5
                    off your bill.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TURMERIC CALL-TO-ACTION BAND */}
      <section className="w-full bg-surface pb-space-xl pt-space-lg">
        <div className="max-w-[1100px] mx-auto px-margin-mobile md:px-margin">
          <div className="bg-secondary-container text-on-secondary-fixed py-10 px-8 rounded-[12px] shadow-sm flex flex-col md:flex-row items-center justify-between gap-space-lg">
            <div className="flex flex-col gap-2 max-w-xl text-center md:text-left">
              <h2 className="font-headline-md text-headline-md sm:text-[32px] sm:leading-tight font-extrabold text-on-secondary-fixed">
                Planning an event or an office order?
              </h2>
              <p className="font-body-md text-body-md text-on-secondary-fixed-variant leading-relaxed">
                We fill 1-litre flasks and serve fresh kulhad chai on-site at
                small neighbourhood gatherings.
              </p>
            </div>
            <Link
              className="inline-flex items-center justify-center bg-primary-container text-on-primary font-label-lg text-label-lg px-8 py-3.5 rounded-full hover:bg-primary transition-all shadow-md active:scale-95 whitespace-nowrap focus:outline-none focus:ring-[3px] focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-secondary-container"
              to="/contact?topic=event"
            >
              Send us a message
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
