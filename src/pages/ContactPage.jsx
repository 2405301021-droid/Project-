import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ApiError, submitContactMessage } from '../services/api';

const FAQS = [
  {
    question: 'Do you take bulk orders?',
    answer:
      'Yes! We prepare 1-litre, 2.5-litre, and 5-litre vacuum flasks for offices and family gatherings with 2 hours advance notice.',
  },
  {
    question: 'Can I bring my own flask?',
    answer: 'Absolutely. We encourage it and give you ₹5 off on every refill.',
  },
  {
    question: 'Do you deliver?',
    answer:
      'We deliver within a 2km radius for orders above ₹200 via direct shop call.',
  },
  {
    question: 'Are you open on holidays?',
    answer: 'We are open 365 days a year. Chai never takes a holiday.',
  },
];

const TOPIC_OPTIONS = [
  { value: 'general', label: 'General question' },
  { value: 'bulk', label: 'Office or bulk order' },
  { value: 'event', label: 'Event booking' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: TOPIC_OPTIONS.some((t) => t.value === initialTopic)
      ? initialTopic
      : 'general',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [successInfo, setSuccessInfo] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    const paramTopic = searchParams.get('topic');
    if (paramTopic && TOPIC_OPTIONS.some((t) => t.value === paramTopic)) {
      setFormData((prev) => ({ ...prev, topic: paramTopic }));
    }
  }, [searchParams]);

  const validateClient = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters)';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please write at least 10 characters in your message';
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) {
      setServerError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessInfo(null);
    setServerError('');

    const validationErrors = validateClient();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await submitContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        topic: formData.topic,
        message: formData.message.trim(),
      });
      setSuccessInfo({
        name: response?.data?.name || formData.name.trim(),
      });
      setFormData((prev) => ({
        name: '',
        email: '',
        topic: prev.topic,
        message: '',
      }));
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors) {
        setFieldErrors(err.fieldErrors);
      }
      setServerError(
        err.message ||
          'Could not reach the server. Please try again in a moment.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="flex flex-col w-full">
      <div className="w-full max-w-[1100px] mx-auto px-margin-mobile md:px-margin pb-space-xl">
        {/* PAGE HEADER */}
        <section className="w-full bg-primary-container text-on-primary py-12 px-8 rounded-b-[16px] mb-12 shadow-sm relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-secondary-container/10 pointer-events-none blur-2xl" />
          <div className="relative z-10 flex flex-col gap-space-xs max-w-2xl">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed">
              Get In Touch
            </span>
            <h1 className="font-headline-xl text-headline-xl text-on-primary tracking-tight">
              Contact Masala Tapri
            </h1>
            <p className="font-body-lg text-body-lg text-on-primary/80 mt-1">
              Questions, bulk orders or event bookings. We reply within a day.
            </p>
          </div>
        </section>

        {/* MAIN TWO COLUMN SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-space-xl items-start">
          {/* LEFT COLUMN: FORM CARD (7 cols) */}
          <section className="lg:col-span-7 bg-surface-container-lowest rounded-[10px] p-8 shadow-sm flex flex-col gap-6">
            {/* Success Banner */}
            {successInfo && (
              <div
                role="status"
                className="bg-tertiary-container text-on-tertiary p-4 rounded-[10px] flex items-start gap-3"
              >
                <span className="material-symbols-outlined material-symbols-filled text-secondary-container text-[24px] shrink-0">
                  check_circle
                </span>
                <div className="flex flex-col">
                  <span className="font-label-lg text-label-lg text-on-tertiary">
                    Message Received
                  </span>
                  <p className="font-body-sm text-body-sm text-on-tertiary/90">
                    Thanks, {successInfo.name}. We got your message and will
                    reply within a day.
                  </p>
                </div>
              </div>
            )}

            {/* Server Error Alert Banner */}
            {serverError && (
              <div
                role="alert"
                className="bg-error-container text-on-error-container p-4 rounded-[10px] flex items-start gap-3"
              >
                <span className="material-symbols-outlined text-error text-[24px] shrink-0">
                  error
                </span>
                <div className="flex flex-col">
                  <span className="font-label-lg text-label-lg text-on-error-container">
                    Transmission Error
                  </span>
                  <p className="font-body-sm text-body-sm text-on-error-container">
                    {serverError}
                  </p>
                </div>
              </div>
            )}

            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Send a message
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Brewing connections daily. Drop your details below.
              </p>
            </div>

            <form
              className="flex flex-col gap-5"
              onSubmit={handleSubmit}
              noValidate
            >
              {/* Name Field */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="contact-name"
                >
                  Your Name <span className="text-error">*</span>
                </label>
                <input
                  className={`h-12 w-full px-4 rounded-[10px] bg-surface-container-lowest text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-4 focus:ring-secondary-container/45 transition-all shadow-sm border border-outline-variant/40 ${
                    fieldErrors.name
                      ? 'ring-2 ring-error bg-error-container/20 border-error'
                      : ''
                  }`}
                  id="contact-name"
                  name="name"
                  placeholder="e.g. Asha Sharma"
                  required
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                />
                {fieldErrors.name && (
                  <span className="font-label-sm text-label-sm text-error flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[16px]">
                      info
                    </span>
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="contact-email"
                >
                  Email Address <span className="text-error">*</span>
                </label>
                <input
                  className={`h-12 w-full px-4 rounded-[10px] bg-surface-container-lowest text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-4 focus:ring-secondary-container/45 transition-all shadow-sm border border-outline-variant/40 ${
                    fieldErrors.email
                      ? 'ring-2 ring-error bg-error-container/20 border-error'
                      : ''
                  }`}
                  id="contact-email"
                  name="email"
                  placeholder="asha@example.com"
                  required
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {fieldErrors.email && (
                  <span className="font-label-sm text-label-sm text-error flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[16px]">
                      info
                    </span>
                    {fieldErrors.email}
                  </span>
                )}
              </div>

              {/* Topic Field */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="contact-topic"
                >
                  Topic
                </label>
                <div className="relative">
                  <select
                    className="h-12 w-full px-4 pr-10 rounded-[10px] bg-surface-container-lowest text-on-surface font-body-md text-body-md appearance-none focus:outline-none focus:ring-4 focus:ring-secondary-container/45 transition-all shadow-sm border border-outline-variant/40"
                    id="contact-topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                  >
                    {TOPIC_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-[20px]">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="contact-message"
                >
                  Message <span className="text-error">*</span>
                </label>
                <textarea
                  className={`w-full p-4 rounded-[10px] bg-surface-container-lowest text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-4 focus:ring-secondary-container/45 transition-all shadow-sm resize-none border border-outline-variant/40 ${
                    fieldErrors.message
                      ? 'ring-2 ring-error bg-error-container/20 border-error'
                      : ''
                  }`}
                  id="contact-message"
                  name="message"
                  placeholder="Tell us what you have in mind..."
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                />
                {fieldErrors.message && (
                  <span className="font-label-sm text-label-sm text-error flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[16px]">
                      info
                    </span>
                    {fieldErrors.message}
                  </span>
                )}
              </div>

              {/* Submit Controls */}
              <div className="pt-2 flex items-center gap-4">
                {submitting ? (
                  <button
                    className="bg-primary-container/70 text-on-primary/80 font-label-lg text-label-lg px-8 py-3.5 rounded-full cursor-not-allowed flex items-center justify-center gap-2"
                    disabled
                    type="button"
                  >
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
                    <span>Sending...</span>
                  </button>
                ) : (
                  <button
                    className="bg-primary-container text-on-primary font-label-lg text-label-lg px-8 py-3.5 rounded-full hover:bg-primary transition-all duration-150 active:scale-[0.98] shadow-sm flex items-center justify-center gap-2"
                    type="submit"
                  >
                    <span>Send message</span>
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* RIGHT COLUMN: VISIT US & INFO CARD (5 cols) */}
          <aside className="lg:col-span-5 bg-surface-container rounded-[10px] p-8 shadow-sm flex flex-col gap-6">
            <div>
              <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">
                Neighborhood Chai Spot
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
                Visit us
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0 shadow-sm text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    location_on
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface">
                    Address
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    12 Station Road, Your City
                    <br />
                    <span className="text-secondary font-medium">
                      (Opposite Old Railway Clock Tower)
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0 shadow-sm text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    call
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface">
                    Phone
                  </span>
                  <a
                    className="font-body-sm text-body-sm text-primary font-medium hover:underline"
                    href="tel:+919876543210"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0 shadow-sm text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    mail
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface">
                    Email
                  </span>
                  <a
                    className="font-body-sm text-body-sm text-primary font-medium hover:underline"
                    href="mailto:hello@masalatapri.example"
                  >
                    hello@masalatapri.example
                  </a>
                </div>
              </div>
            </div>

            {/* Opening Hours Table */}
            <div className="bg-surface-container-lowest rounded-[10px] p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-surface-container-highest">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  schedule
                </span>
                <span className="font-label-md text-label-md text-on-surface">
                  Brewing Hours
                </span>
              </div>
              <dl className="flex flex-col gap-2.5 font-body-sm text-body-sm">
                <div className="flex justify-between items-center text-on-surface-variant">
                  <dt className="font-medium text-on-surface">
                    Monday – Friday
                  </dt>
                  <dd className="text-right">7:00 am – 10:00 pm</dd>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant">
                  <dt className="font-medium text-on-surface">Saturday</dt>
                  <dd className="text-right">7:00 am – 11:00 pm</dd>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant">
                  <dt className="font-medium text-on-surface">Sunday</dt>
                  <dd className="text-right text-secondary font-medium">
                    8:00 am – 11:00 pm
                  </dd>
                </div>
              </dl>
            </div>

            {/* Stylized Illustrated Map Block */}
            <div
              className="w-full h-56 rounded-[10px] bg-surface-container-highest relative overflow-hidden shadow-sm flex items-center justify-center"
              aria-label="Stylized map of 12 Station Road, Opposite Old Railway Clock Tower"
            >
              <svg
                className="absolute inset-0 w-full h-full object-cover"
                viewBox="0 0 400 240"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <rect width="400" height="240" fill="#dfe0ff" />
                <path
                  d="M0 195 Q110 170 210 190 T400 175 L400 240 L0 240 Z"
                  fill="#bcc2ff"
                  opacity="0.55"
                />
                <path
                  d="M0 72 L400 95"
                  stroke="#fbf8ff"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M195 0 L225 240"
                  stroke="#fbf8ff"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <path
                  d="M45 20 L145 220"
                  stroke="#f4f2ff"
                  strokeWidth="8"
                  strokeDasharray="6 6"
                />
                <rect
                  x="75"
                  y="105"
                  width="64"
                  height="38"
                  rx="6"
                  fill="#c6c5d1"
                  opacity="0.55"
                />
                <rect
                  x="255"
                  y="32"
                  width="76"
                  height="34"
                  rx="6"
                  fill="#c6c5d1"
                  opacity="0.55"
                />
                <circle cx="208" cy="83" r="14" fill="#febf42" opacity="0.45" />
              </svg>

              <div className="relative z-10 inset-0 bg-primary/15 backdrop-blur-[1px] w-full h-full flex flex-col items-center justify-center p-4 text-center">
                <div className="bg-surface-container-lowest px-4 py-2.5 rounded-full shadow-md flex items-center gap-2">
                  <span className="material-symbols-outlined material-symbols-filled text-secondary-container text-[20px]">
                    location_on
                  </span>
                  <span className="font-label-md text-label-md text-on-surface font-bold">
                    Masala Tapri Shop
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-primary bg-primary-container/90 px-3 py-1 rounded-full mt-2">
                  Station Road Junction
                </span>
              </div>
            </div>
          </aside>
        </div>

        {/* FREQUENTLY ASKED QUESTIONS SECTION */}
        <section className="w-full bg-surface-container-lowest rounded-[10px] p-8 shadow-sm">
          <div className="max-w-2xl mb-8">
            <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">
              Tapri Knowledge
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">
              Frequently Asked Questions
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Everything you need to know about our chai batches, pickup
              protocols, and catering.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-surface-container-high">
            {FAQS.map((faq, idx) => {
              const isExpanded = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5 first:pt-0 last:pb-0">
                  <button
                    aria-expanded={isExpanded}
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between text-left gap-4 focus:outline-none focus:text-primary transition-colors"
                    type="button"
                  >
                    <span className="font-headline-sm text-headline-sm text-on-surface">
                      {faq.question}
                    </span>
                    <span
                      className={`material-symbols-outlined text-[24px] text-outline transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isExpanded && (
                    <div className="mt-3 pr-8">
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
