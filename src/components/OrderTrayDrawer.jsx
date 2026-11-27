import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { submitOrderEnquiry } from '../services/api';

export default function OrderTrayDrawer() {
  const {
    items,
    subtotal,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    clearTray,
  } = useOrder();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [pickupType, setPickupType] = useState('counter');
  const [bringOwnFlask, setBringOwnFlask] = useState(false);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  if (!drawerOpen) return null;

  const discount = bringOwnFlask && items.length > 0 ? 5 : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (items.length === 0) {
      setErrorMsg('Add at least one item from the menu first.');
      return;
    }

    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }

    if (!customerPhone.trim() || customerPhone.trim().length < 8) {
      setErrorMsg('Please enter a valid phone number so we can confirm.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitOrderEnquiry({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim(),
        pickupType,
        bringOwnFlask,
        notes: notes.trim(),
        items: items.map((item) => ({
          menuItemId: item.menuItemId,
          name: item.name,
          quantity: item.quantity,
        })),
      });
      setConfirmation(response.data);
      clearTray();
      setNotes('');
    } catch (err) {
      setErrorMsg(err.message || 'Could not submit order enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setDrawerOpen(false);
    setErrorMsg('');
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-primary/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Custom Order Enquiry"
    >
      <div
        className="fixed inset-0"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md bg-surface-container-lowest h-full shadow-[0_12px_32px_-4px_rgba(25,32,80,0.2)] flex flex-col">
        <div className="bg-primary-container text-on-primary px-6 py-5 flex items-center justify-between">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
              Fresh Stall Tray
            </span>
            <h2 className="font-headline-md text-headline-md text-on-primary font-bold">
              Custom Order Enquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close order tray"
            className="w-9 h-9 rounded-full bg-primary/60 text-on-primary flex items-center justify-center hover:bg-secondary-container hover:text-on-secondary-fixed transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
          {confirmation && (
            <div className="bg-tertiary-container text-on-tertiary p-4 rounded-[10px] flex items-start gap-3">
              <span className="material-symbols-outlined material-symbols-filled text-secondary-container text-[24px] shrink-0">
                check_circle
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label-lg text-label-lg">
                  Enquiry Sent ({confirmation.referenceCode})
                </span>
                <p className="font-body-sm text-body-sm text-on-tertiary/90">
                  Thanks, {confirmation.customerName}! Estimated total: ₹
                  {confirmation.totalAmount}. Our counter team will reach out
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="text-left font-label-sm text-secondary-fixed underline mt-1 w-fit"
                >
                  Start another enquiry
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="bg-error-container text-on-error-container p-4 rounded-[10px] flex items-start gap-3">
              <span className="material-symbols-outlined text-error text-[22px] shrink-0">
                error
              </span>
              <p className="font-body-sm text-body-sm">{errorMsg}</p>
            </div>
          )}

          {items.length === 0 ? (
            <div className="bg-surface-container-low rounded-[10px] p-8 text-center flex flex-col items-center gap-3 my-auto">
              <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[28px]">
                  local_cafe
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                Your chai tray is empty
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Add cups, flasks, or snacks from the menu to send a pickup or
                office enquiry to the stall.
              </p>
              <Link
                to="/menu"
                onClick={handleClose}
                className="mt-2 inline-flex items-center justify-center bg-secondary-container text-on-secondary-fixed font-label-md text-label-md px-6 py-2.5 rounded-full hover:bg-secondary-fixed-dim transition-colors shadow-sm"
              >
                Browse the menu
              </Link>
            </div>
          ) : (
            <>
              <div className="flex flex-col divide-y divide-dashed divide-outline-variant/40 bg-surface-container-low rounded-[10px] p-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-label-lg text-label-lg text-on-surface truncate">
                        {item.name}
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        ₹{item.price} each
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Decrease ${item.name}`}
                        className="w-7 h-7 rounded-full bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-center text-primary hover:bg-secondary-container transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          remove
                        </span>
                      </button>
                      <span className="font-label-md text-label-md w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Increase ${item.name}`}
                        className="w-7 h-7 rounded-full bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-center text-primary hover:bg-secondary-container transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          add
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="ml-1 text-outline hover:text-error transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <label className="flex items-center justify-between gap-3 p-3.5 rounded-[10px] bg-tertiary-fixed/40 cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={bringOwnFlask}
                    onChange={(e) => setBringOwnFlask(e.target.checked)}
                    className="w-5 h-5 accent-primary-container rounded"
                  />
                  <div>
                    <span className="font-label-md text-label-md text-on-tertiary-fixed block">
                      Bring my own flask / container
                    </span>
                    <span className="font-body-sm text-[13px] text-on-tertiary-fixed-variant">
                      Instant ₹5 eco discount applied
                    </span>
                  </div>
                </div>
                <span className="font-label-md text-on-tertiary-fixed-variant font-bold">
                  -₹5
                </span>
              </label>

              <div className="bg-surface-container rounded-[10px] p-4 flex flex-col gap-1.5">
                <div className="flex justify-between font-body-sm text-on-surface-variant">
                  <span>Items subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between font-body-sm text-on-tertiary-fixed-variant">
                    <span>Own flask discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between font-headline-sm text-headline-sm text-primary font-bold pt-1.5 border-t border-dashed border-outline-variant/40">
                  <span>Estimated total</span>
                  <span>₹{finalTotal}</span>
                </div>
              </div>

              <form onSubmit={handleSubmitOrder} className="flex flex-col gap-3.5">
                <div>
                  <label
                    htmlFor="tray-name"
                    className="font-label-md text-label-md text-on-surface block mb-1"
                  >
                    Your Name *
                  </label>
                  <input
                    id="tray-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    className="h-11 w-full px-3.5 rounded-[10px] border border-outline-variant/60 bg-surface-container-lowest text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="tray-phone"
                      className="font-label-md text-label-md text-on-surface block mb-1"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="tray-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="h-11 w-full px-3.5 rounded-[10px] border border-outline-variant/60 bg-surface-container-lowest text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary-container"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="tray-pickup"
                      className="font-label-md text-label-md text-on-surface block mb-1"
                    >
                      Order Type
                    </label>
                    <select
                      id="tray-pickup"
                      value={pickupType}
                      onChange={(e) => setPickupType(e.target.value)}
                      className="h-11 w-full px-3 rounded-[10px] border border-outline-variant/60 bg-surface-container-lowest text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary-container"
                    >
                      <option value="counter">Counter Pickup</option>
                      <option value="flask">Takeaway Flask</option>
                      <option value="catering">Office / Event</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="tray-email"
                    className="font-label-md text-label-md text-on-surface block mb-1"
                  >
                    Email (optional)
                  </label>
                  <input
                    id="tray-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 w-full px-3.5 rounded-[10px] border border-outline-variant/60 bg-surface-container-lowest text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  />
                </div>
                <div>
                  <label
                    htmlFor="tray-notes"
                    className="font-label-md text-label-md text-on-surface block mb-1"
                  >
                    Sugar / Ginger / Timing Notes
                  </label>
                  <textarea
                    id="tray-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Less sugar, pickup at 5:30 pm"
                    className="w-full p-3 rounded-[10px] border border-outline-variant/60 bg-surface-container-lowest text-on-surface font-body-sm resize-none focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-1 bg-primary-container text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full hover:bg-primary transition-all shadow-sm disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5 text-secondary-container"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                          fill="currentColor"
                        />
                      </svg>
                      <span>Sending enquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Place Order Enquiry</span>
                      <span className="material-symbols-outlined text-[18px]">
                        arrow_forward
                      </span>
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
