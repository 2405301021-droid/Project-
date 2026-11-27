import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchMenuItems } from '../services/api';
import { useOrder } from '../context/OrderContext';

const FILTER_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'chai', label: 'Chai' },
  { key: 'cold', label: 'Cold drinks' },
  { key: 'snacks', label: 'Snacks' },
];

const CATEGORY_META = [
  { key: 'chai', title: 'Chai', icon: 'local_cafe' },
  { key: 'cold', title: 'Cold Drinks', icon: 'glass_cup' },
  { key: 'snacks', title: 'Snacks', icon: 'bakery_dining' },
];

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(
    FILTER_OPTIONS.some((opt) => opt.key === initialCategory)
      ? initialCategory
      : 'all'
  );
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { addItem, items: trayItems, totalCount, setDrawerOpen } = useOrder();

  const loadMenu = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchMenuItems();
      setMenuItems(response.data || []);
    } catch (err) {
      setError(
        err.message || 'Fresh simmer brewing interrupted. Check connection.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMenu();
  }, [loadMenu]);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    if (FILTER_OPTIONS.some((opt) => opt.key === paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (categoryKey) => {
    setActiveCategory(categoryKey);
    if (categoryKey === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryKey });
    }
  };

  const visibleSections = useMemo(() => {
    return CATEGORY_META.filter(
      (cat) => activeCategory === 'all' || cat.key === activeCategory
    )
      .map((cat) => ({
        ...cat,
        items: menuItems.filter((item) => item.category === cat.key),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [menuItems, activeCategory]);

  const getItemQuantity = (item) => {
    const id = item._id || item.slug || item.name;
    return trayItems.find((entry) => entry.id === id)?.quantity || 0;
  };

  return (
    <div className="flex flex-col w-full">
      <div className="w-full max-w-[1100px] mx-auto px-margin-mobile md:px-margin pb-space-xl">
        {/* 1. PAGE HEADER */}
        <section className="bg-primary-container text-on-primary py-12 px-8 rounded-b-[16px] mb-8 shadow-sm relative overflow-hidden">
          <div className="absolute -right-6 -bottom-8 opacity-15 pointer-events-none hidden md:block">
            <svg
              fill="none"
              height="260"
              viewBox="0 0 200 240"
              width="220"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M75 15 C80 30, 70 45, 78 60"
                fill="none"
                stroke="#FEB839"
                strokeLinecap="round"
                strokeWidth="4"
              />
              <path
                d="M100 8 C108 28, 92 48, 103 66"
                fill="none"
                stroke="#FEB839"
                strokeLinecap="round"
                strokeWidth="4"
              />
              <path
                d="M125 15 C130 30, 120 45, 128 60"
                fill="none"
                stroke="#FEB839"
                strokeLinecap="round"
                strokeWidth="4"
              />
              <path
                d="M45 85 L65 210 Q68 225 100 225 Q132 225 135 210 L155 85 Z"
                fill="#D36B42"
                stroke="#70361A"
                strokeWidth="5"
              />
              <path
                d="M49 115 Q100 125 151 115"
                fill="none"
                opacity="0.6"
                stroke="#70361A"
                strokeWidth="3"
              />
              <path
                d="M54 148 Q100 158 146 148"
                fill="none"
                opacity="0.6"
                stroke="#70361A"
                strokeWidth="3"
              />
              <path
                d="M60 180 Q100 188 140 180"
                fill="none"
                opacity="0.6"
                stroke="#70361A"
                strokeWidth="3"
              />
              <ellipse
                cx="100"
                cy="85"
                fill="#F4B63A"
                rx="55"
                ry="18"
                stroke="#70361A"
                strokeWidth="5"
              />
              <ellipse cx="100" cy="85" fill="#E8C380" rx="46" ry="13" />
              <circle cx="85" cy="83" fill="#2E6B52" r="3" />
              <circle cx="118" cy="84" fill="#4B2A1E" r="3" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-space-xs mb-space-xs">
              <span className="font-label-sm text-label-sm tracking-wider uppercase text-secondary-container">
                Bespoke Tapri Offerings
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container inline-block" />
              <span className="font-label-sm text-label-sm text-on-primary-container">
                Est. 2025
              </span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-on-primary mb-space-xs tracking-tight">
              Our Menu
            </h1>
            <p className="font-body-lg text-body-lg text-on-primary/85 leading-relaxed">
              Prices are in rupees and include all taxes. Made fresh to order.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="bg-surface-container-lowest/15 backdrop-blur-md text-on-primary text-body-sm font-label-md px-4 py-1.5 rounded-full inline-flex items-center gap-2 shadow-sm">
                <span className="material-symbols-outlined text-[18px] text-secondary-fixed">
                  info
                </span>
                Ask for less sugar or extra ginger at the counter.
              </span>
              {totalCount > 0 && (
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="bg-secondary-container text-on-secondary-fixed font-label-md text-label-md px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-sm hover:bg-secondary-fixed-dim transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    local_mall
                  </span>
                  Order Tray ({totalCount})
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 2. FILTER CHIPS ROW */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-8">
          <div
            aria-label="Menu category filters"
            className="flex items-center flex-wrap gap-space-sm"
            role="tablist"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeCategory === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(opt.key)}
                  className={`${
                    isSelected
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-high shadow-sm'
                  } font-label-md text-label-md px-6 py-2.5 rounded-full transition-all duration-200 cursor-pointer hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-secondary-container`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm bg-surface-container px-3 py-1.5 rounded-full self-start md:self-auto">
            <span className="material-symbols-outlined text-[16px] text-secondary">
              tune
            </span>
            <span>Click chips above to dynamically sort authentic stall items</span>
          </div>
        </div>

        {/* 3. MENU CONTENT / LOADING / ERROR / EMPTY STATES */}
        {loading ? (
          <div className="flex flex-col gap-8" aria-label="Loading menu">
            {[1, 2].map((sectionIdx) => (
              <div
                key={sectionIdx}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="h-7 bg-surface-container-high rounded-full w-36 animate-pulse" />
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse" />
                </div>
                <div className="flex flex-col gap-5 animate-pulse">
                  {[1, 2, 3].map((rowIdx) => (
                    <div key={rowIdx}>
                      <div className="flex justify-between items-center mb-2">
                        <div className="h-5 bg-surface-container-high rounded-full w-2/5" />
                        <div className="h-5 bg-surface-container-high rounded-full w-14" />
                      </div>
                      <div className="h-3 bg-surface-container rounded-full w-4/5" />
                      {rowIdx < 3 && (
                        <div className="h-px border-b border-dashed border-outline-variant/20 mt-4" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
            <div className="bg-error-container/20 rounded-lg p-8 text-center max-w-lg mx-auto">
              <span className="material-symbols-outlined text-error text-[40px] mb-2">
                wifi_tethering_off
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface text-[20px] leading-tight mb-2 font-semibold">
                We could not load the menu right now
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
                {error}
              </p>
              <button
                type="button"
                onClick={loadMenu}
                className="bg-secondary-container text-on-secondary-fixed font-label-md text-label-md px-6 py-2.5 rounded-full hover:bg-secondary-fixed-dim transition-colors shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">
                  refresh
                </span>
                Try again
              </button>
            </div>
          </div>
        ) : visibleSections.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
            <div className="bg-surface-container-low rounded-lg p-8 text-center flex flex-col items-center max-w-md mx-auto">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-outline mb-3">
                <span className="material-symbols-outlined text-[24px]">
                  coffee
                </span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                Nothing here yet
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 mb-4">
                Check back soon for freshly added seasonal brews.
              </p>
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className="bg-primary-container text-on-primary font-label-md px-5 py-2 rounded-full hover:bg-primary transition-colors"
              >
                Show all items
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {visibleSections.map((section) => (
              <section key={section.key} className="menu-category-section">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[20px]">
                      {section.icon}
                    </span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                    {section.title}
                  </h2>
                </div>
                <div className="w-16 h-1 bg-secondary-container rounded-full mb-6" />

                <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col">
                  {section.items.map((item, idx) => {
                    const qty = getItemQuantity(item);
                    const isLast = idx === section.items.length - 1;
                    return (
                      <div
                        key={item._id || item.slug || item.name}
                        className={`py-4 ${
                          !isLast
                            ? 'border-b border-dashed border-outline-variant/30'
                            : ''
                        } flex flex-col md:flex-row md:items-baseline justify-between gap-2 hover:bg-surface-container-low/40 rounded-lg transition-colors px-2`}
                      >
                        <div className="flex-1 pr-4">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                              {item.name}
                            </span>
                            {item.badge === 'Most ordered' && (
                              <span className="bg-tertiary-container text-tertiary-fixed font-label-sm text-label-sm px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider inline-flex items-center gap-1">
                                <span className="material-symbols-outlined text-[12px]">
                                  grade
                                </span>
                                Most ordered
                              </span>
                            )}
                            {item.badge && item.badge !== 'Most ordered' && (
                              <span className="bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm px-2 py-0.5 rounded-full font-bold">
                                {item.badge}
                              </span>
                            )}
                            {qty > 0 && (
                              <span className="bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm px-2 py-0.5 rounded-full">
                                {qty} in tray
                              </span>
                            )}
                          </div>
                          <p className="font-body-md text-body-md text-on-surface-variant">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
                          <span className="font-headline-md text-headline-md text-primary font-bold">
                            ₹{item.price}
                          </span>
                          <button
                            type="button"
                            aria-label={`Add ${item.name}`}
                            onClick={() => addItem(item)}
                            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-secondary-container hover:text-on-secondary-fixed transition-colors active:scale-95 focus:outline-none focus:ring-2 focus:ring-secondary-container"
                          >
                            <span className="material-symbols-outlined text-[20px]">
                              add
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
