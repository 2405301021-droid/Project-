import { Link } from 'react-router-dom';

const MILESTONES = [
  {
    year: '2018',
    title: 'The first stove',
    description:
      'A steel kettle, two brass pots, and ten glass tumblers outside Station Road.',
    icon: 'outdoor_grill',
    cardClass: 'bg-surface-container-low hover:bg-surface-container',
    badgeClass: 'bg-secondary-container text-on-secondary-fixed',
  },
  {
    year: '2021',
    title: 'The first bench',
    description:
      'Wooden benches added under the neem tree as neighbours stayed to talk.',
    icon: 'deck',
    cardClass: 'bg-surface-container-low hover:bg-surface-container',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
  },
  {
    year: 'Today',
    title: "Today's shop",
    description:
      'A permanent warm shop serving over 800 slow-brewed kulhads daily with the same original recipe.',
    icon: 'storefront',
    cardClass: 'bg-surface-container-high hover:bg-surface-variant',
    badgeClass: 'bg-primary-container text-on-primary',
  },
];

const PILLARS = [
  {
    icon: 'nutrition',
    title: 'Fresh spices',
    description:
      'Ginger pounded in brass mortar every hour, whole green cardamom pods, and Ceylon cinnamon.',
    tag: 'Crushed on-demand',
  },
  {
    icon: 'currency_rupee',
    title: 'Fair prices',
    description:
      'Nothing on our menu is priced above ₹100, keeping great chai accessible to everyone every day.',
    tag: 'Always approachable',
  },
  {
    icon: 'compost',
    title: 'Less waste',
    description:
      '100% biodegradable terracotta kulhads and an instant ₹5 discount when you bring your own thermos or flask.',
    tag: 'Zero single-use plastic',
  },
];

const TEAM_MEMBERS = [
  'Ramesh • Head Brewer',
  'Bablu • Spice Master',
  'Sunita • Bun Maska Specialist',
  'Deepak • Morning Shifts',
  'Imran • Tapri Host',
];

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Top Brand Banner Header */}
      <section className="w-full bg-primary-container text-on-primary py-12 px-8 rounded-b-[16px] mb-12 shadow-sm relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-secondary-container/10 rounded-full blur-2xl pointer-events-none" />
        <div className="max-w-[1100px] mx-auto relative z-10 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/20 text-secondary-fixed mb-4">
            <span className="material-symbols-outlined text-[18px]">
              local_cafe
            </span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider">
              Neighborhood Chai Chronicles
            </span>
          </div>
          <h1 className="font-headline-xl text-headline-xl text-on-primary font-bold tracking-tight">
            About Masala Tapri
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary/90 max-w-2xl mt-2 leading-relaxed">
            A neighbourhood tea shop built around one idea: chai should taste
            like someone made it for you.
          </p>
        </div>
      </section>

      <div className="max-w-[1100px] mx-auto px-margin-mobile md:px-margin w-full flex flex-col gap-16 pb-20">
        {/* Section 1: Our Story */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 text-on-tertiary-fixed-variant">
              <span className="material-symbols-outlined text-[20px]">
                history_edu
              </span>
              <span className="font-label-md text-label-md uppercase tracking-wider">
                The Tapri Origins
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface leading-tight">
              Born at the bus stand
            </h2>
            <div className="flex flex-col gap-4 text-on-surface-variant font-body-md text-body-md leading-relaxed">
              <p>
                Masala Tapri started as a single stove and a steel kettle
                outside a bus stop. Regulars asked for stronger tea, then for
                ginger, then for a place to sit. Before long, what started as a
                five-minute morning pit stop turned into the daily meeting
                ground for morning walkers, college students, and office
                commuters.
              </p>
              <p>
                Every pot is brewed from loose Assam garden leaf and whole
                spices crushed right before going into the water. We never use
                premix powders, tea concentrates, or artificial flavour drops.
                It takes eight minutes instead of two, but once you taste the
                ginger warming your throat, you understand why we refuse to rush.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 py-2 px-4 rounded-lg bg-surface-container text-on-surface">
                <span className="material-symbols-outlined text-secondary-container">
                  timer
                </span>
                <span className="font-label-md text-label-md">
                  8-Minute Slow Boil
                </span>
              </div>
              <div className="flex items-center gap-2 py-2 px-4 rounded-lg bg-surface-container text-on-surface">
                <span className="material-symbols-outlined text-tertiary-container">
                  eco
                </span>
                <span className="font-label-md text-label-md">
                  100% Raw Ingredients
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Kulhad Graphic Card */}
          <div className="md:col-span-5 flex flex-col">
            <div className="bg-surface-container-low rounded-xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-sm group hover:shadow-md transition-shadow">
              <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-secondary-container/15 blur-xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-tertiary-fixed-dim/20 blur-xl pointer-events-none" />

              <div className="w-full flex justify-between items-center px-4 mb-2 opacity-60">
                <svg
                  className="text-tertiary"
                  fill="none"
                  height="24"
                  viewBox="0 0 24 24"
                  width="24"
                >
                  <path
                    d="M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2ZM12 20C7.6 20 4 16.4 4 12C4 7.6 7.6 4 12 4C16.4 4 20 7.6 20 12C20 16.4 16.4 20 12 20Z"
                    fill="currentColor"
                    fillOpacity="0.15"
                  />
                  <path
                    d="M12 6C9 9 9 15 12 18C15 15 15 9 12 6Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="font-label-sm text-label-sm text-on-tertiary-fixed-variant bg-tertiary-fixed/30 px-3 py-1 rounded-full">
                  Earthy Clay
                </span>
                <svg
                  className="text-tertiary rotate-45"
                  fill="none"
                  height="24"
                  viewBox="0 0 24 24"
                  width="24"
                >
                  <path
                    d="M12 6C9 9 9 15 12 18C15 15 15 9 12 6Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <div className="w-64 h-64 my-4 flex items-center justify-center p-2 relative">
                <img
                  alt="Terracotta Kulhad of Masala Chai"
                  className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                  src="/images/clay-kulhad.png"
                />
              </div>

              <div className="mt-2 bg-surface-container-lowest/90 px-4 py-3 rounded-lg w-full">
                <p className="font-body-sm text-body-sm text-on-surface-variant italic">
                  "Handmade terracotta kulhads from local potters in the old
                  city."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Milestones Timeline */}
        <section className="flex flex-col gap-8 bg-surface-container-lowest rounded-xl p-8 md:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label-md text-label-md uppercase tracking-wider text-secondary">
                Step By Step
              </span>
              <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mt-1">
                Our Journey
              </h2>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
              From roadside embers to your daily community parlor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative mt-4">
            {MILESTONES.map((milestone) => (
              <div
                key={milestone.year}
                className={`flex flex-col p-6 rounded-lg relative group transition-colors ${milestone.cardClass}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-headline-md text-headline-md font-extrabold text-primary">
                    {milestone.year}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${milestone.badgeClass}`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {milestone.icon}
                    </span>
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-2">
                  {milestone.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: What We Stand For */}
        <section className="flex flex-col gap-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="font-label-md text-label-md uppercase tracking-wider text-on-tertiary-fixed-variant">
              Craft Principles
            </span>
            <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mt-1">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-surface-container-lowest p-8 rounded-xl flex flex-col gap-4 shadow-sm hover:translate-y-[-2px] transition-transform"
              >
                <div className="w-12 h-12 rounded-full bg-tertiary-container/10 flex items-center justify-center text-tertiary-container">
                  <span className="material-symbols-outlined text-[26px]">
                    {pillar.icon}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {pillar.description}
                </p>
                <div className="mt-auto pt-4 flex items-center gap-2 text-on-tertiary-fixed-variant">
                  <span className="material-symbols-outlined text-[18px]">
                    check_circle
                  </span>
                  <span className="font-label-sm text-label-sm font-semibold">
                    {pillar.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: The Team Section */}
        <section className="bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-primary font-label-md text-label-md font-semibold">
              <span className="material-symbols-outlined text-[20px]">
                groups
              </span>
              <span>Meet The Tapri Wallahs</span>
            </div>
            <h2 className="font-headline-md text-headline-md font-bold text-on-surface">
              Five friendly faces behind the counter
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Ramesh, Bablu, Sunita, Deepak, and Imran. Between us, we have
              boiled over two hundred thousand pots of chai and remember how
              three hundred regulars like their sugar.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              {TEAM_MEMBERS.map((member) => (
                <span
                  key={member}
                  className="px-3 py-1 bg-surface-container text-on-surface text-label-sm font-label-sm rounded-full"
                >
                  {member}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center sm:items-end w-full md:w-auto shrink-0">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#232C6B] text-white px-8 py-3.5 rounded-full font-label-lg text-label-lg font-bold hover:bg-[#192050] active:scale-95 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary-container"
            >
              <span>Say hello</span>
              <span className="material-symbols-outlined text-[20px]">
                arrow_forward
              </span>
            </Link>
            <span className="font-label-sm text-label-sm text-outline mt-2">
              Drop by any morning from 7 AM
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
