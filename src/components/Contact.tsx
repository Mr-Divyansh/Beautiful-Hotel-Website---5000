import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppLink,
  isEmailConfigured,
  isPhoneConfigured,
  isWhatsAppConfigured,
} from '../config/hotel';
import { Reveal } from './Reveal';

interface ContactProps {
  presetMessage: string;
  presetVersion: number;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  message?: string;
}

export function Contact({ presetMessage, presetVersion }: ContactProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedText, setPreparedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const hasWhatsApp = isWhatsAppConfigured();
  const hasPhone = isPhoneConfigured();
  const hasEmail = isEmailConfigured();

  useEffect(() => {
    if (presetVersion > 0 && presetMessage) {
      setMessage(presetMessage);
      setErrors((prev) => ({ ...prev, message: undefined }));
      setPreparedText(null);
    }
  }, [presetMessage, presetVersion]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone =
        'Please enter a valid phone number (10 to 15 digits).';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        'Please enter a brief enquiry message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedText(null);
      return;
    }

    const formatted = [
      `Enquiry for ${HOTEL_CONFIG.name} (${HOTEL_CONFIG.city})`,
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Message: ${message.trim()}`,
    ].join('\n');

    setPreparedText(formatted);
    setCopied(false);

    const waUrl = buildWhatsAppLink(formatted);
    if (waUrl) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directWaUrl = buildWhatsAppLink(
    `Hello ${HOTEL_CONFIG.name}, I would like to enquire about a stay in Aligarh.`
  );
  const preparedWaUrl = preparedText ? buildWhatsAppLink(preparedText) : null;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 lg:py-32 bg-[#FFFFFF] border-t border-[#E9E1D3]"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details Column */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#183D35] mb-4">
              Contact Us
            </p>
            <h2
              id="contact-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#183D35] mb-5"
            >
              We&apos;d Love to Hear From You.
            </h2>
            <p className="text-base sm:text-[17px] leading-[1.75] text-[#242824]/80 mb-10">
              Have a question or planning your stay? Reach out to our team.
              We&apos;re happy to assist you.
            </p>

            <div className="divide-y divide-[#E9E1D3] border-y border-[#E9E1D3]">
              <div className="py-5 flex items-start gap-4">
                <Phone
                  className="w-5 h-5 text-[#183D35] shrink-0 mt-0.5 stroke-[1.6]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#183D35]/70 font-medium mb-1">
                    Phone
                  </p>
                  {hasPhone ? (
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.phoneTel}`}
                      className="text-sm sm:text-[15px] text-[#242824] hover:text-[#183D35] underline-offset-4 hover:underline"
                    >
                      {HOTEL_CONFIG.contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="text-sm sm:text-[15px] text-[#242824]/75">
                      {HOTEL_CONFIG.contact.phoneDisplay}
                    </p>
                  )}
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Mail
                  className="w-5 h-5 text-[#183D35] shrink-0 mt-0.5 stroke-[1.6]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#183D35]/70 font-medium mb-1">
                    Email
                  </p>
                  {hasEmail ? (
                    <a
                      href={`mailto:${HOTEL_CONFIG.contact.emailAddress}`}
                      className="text-sm sm:text-[15px] text-[#242824] hover:text-[#183D35] underline-offset-4 hover:underline"
                    >
                      {HOTEL_CONFIG.contact.emailDisplay}
                    </a>
                  ) : (
                    <p className="text-sm sm:text-[15px] text-[#242824]/75">
                      {HOTEL_CONFIG.contact.emailDisplay}
                    </p>
                  )}
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[#183D35] shrink-0 mt-0.5 stroke-[1.6]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#183D35]/70 font-medium mb-1">
                    Location
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#242824] mb-1">
                    {HOTEL_CONFIG.landmark}
                  </p>
                  <a
                    href={HOTEL_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#183D35] hover:underline underline-offset-4"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              {directWaUrl ? (
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-md bg-[#183D35] text-[#F8F6F0] text-sm font-medium hover:bg-[#112D27] transition-colors duration-200 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              ) : (
                <div className="p-4 sm:p-5 rounded-xl bg-[#F8F6F0] border border-[#E9E1D3] text-xs leading-relaxed text-[#242824]/75">
                  <p className="font-medium text-[#183D35] inline-flex items-center gap-1.5 mb-1.5">
                    <MessageCircle className="w-4 h-4 stroke-[1.7]" aria-hidden="true" />
                    WhatsApp Number Pending Confirmation
                  </p>
                  <p>
                    Add Hotel Gulmarg&apos;s verified WhatsApp number to{' '}
                    <code className="font-mono text-[11px] bg-[#E9E1D3]/75 px-1.5 py-0.5 rounded">
                      contact.whatsappDigits
                    </code>{' '}
                    in{' '}
                    <code className="font-mono text-[11px] bg-[#E9E1D3]/75 px-1.5 py-0.5 rounded">
                      src/config/hotel.ts
                    </code>{' '}
                    to activate one-tap WhatsApp enquiries across every section.
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          {/* Enquiry Form Column */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-xl bg-[#F8F6F0] border border-[#E9E1D3]">
              <h3 className="font-serif text-2xl sm:text-[1.8rem] font-medium text-[#183D35] mb-2">
                Send an Enquiry
              </h3>
              <p className="text-sm text-[#242824]/70 mb-7 leading-relaxed">
                Complete the details below to prepare your enquiry message. No
                enquiry is ever marked as sent unless delivered directly via
                WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-medium text-[#183D35] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="enquiry-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'enquiry-name-error' : undefined
                    }
                    className="w-full min-h-[48px] px-4 py-3 rounded-md bg-[#FFFFFF] border border-[#E9E1D3] text-[#242824] placeholder:text-[#242824]/40 focus:outline-none focus:border-[#183D35] transition-colors text-sm sm:text-[15px]"
                  />
                  {errors.fullName && (
                    <p
                      id="enquiry-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-medium text-[#183D35] mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="+91 98XXXXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? 'enquiry-phone-error' : undefined
                    }
                    className="w-full min-h-[48px] px-4 py-3 rounded-md bg-[#FFFFFF] border border-[#E9E1D3] text-[#242824] placeholder:text-[#242824]/40 focus:outline-none focus:border-[#183D35] transition-colors text-sm sm:text-[15px] tabular-nums"
                  />
                  {errors.phone && (
                    <p
                      id="enquiry-phone-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-medium text-[#183D35] mb-2"
                  >
                    Enquiry Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Share your preferred dates, room or event questions..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'enquiry-message-error' : undefined
                    }
                    className="w-full px-4 py-3 rounded-md bg-[#FFFFFF] border border-[#E9E1D3] text-[#242824] placeholder:text-[#242824]/40 focus:outline-none focus:border-[#183D35] transition-colors text-sm sm:text-[15px] resize-y"
                  />
                  {errors.message && (
                    <p
                      id="enquiry-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-md bg-[#183D35] text-[#F8F6F0] text-sm font-medium hover:bg-[#112D27] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    {hasWhatsApp ? 'Continue on WhatsApp' : 'Prepare Enquiry'}
                  </button>
                  <span className="text-xs text-[#242824]/60 leading-relaxed">
                    {hasWhatsApp
                      ? 'Opens your drafted message in WhatsApp so you can press send directly.'
                      : 'Creates a ready-to-send enquiry draft while the hotel number is pending verification.'}
                  </span>
                </div>
              </form>

              {/* Transparent handoff panel — never claims fake backend delivery */}
              {preparedText && (
                <div
                  role="status"
                  className="mt-7 p-5 rounded-lg bg-[#FFFFFF] border border-[#A8B5A0]"
                >
                  <p className="text-sm font-medium text-[#183D35] mb-1">
                    {hasWhatsApp
                      ? 'WhatsApp draft opened'
                      : 'Enquiry draft ready (not yet sent)'}
                  </p>
                  <p className="text-xs text-[#242824]/75 mb-3 leading-relaxed">
                    {hasWhatsApp
                      ? 'Please review and press send inside WhatsApp to deliver your enquiry to Hotel Gulmarg. You can also copy the message below.'
                      : 'No verified WhatsApp number or backend email service is connected yet. Copy this message to share directly once Hotel Gulmarg confirms their contact number.'}
                  </p>
                  <pre className="p-3.5 rounded-md bg-[#F8F6F0] border border-[#E9E1D3] text-xs text-[#242824] whitespace-pre-wrap font-sans leading-relaxed mb-4">
                    {preparedText}
                  </pre>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {preparedWaUrl && (
                      <a
                        href={preparedWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-md bg-[#183D35] text-xs font-medium text-[#F8F6F0] hover:bg-[#112D27] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        Open in WhatsApp
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-md border border-[#183D35] text-xs font-medium text-[#183D35] hover:bg-[#183D35] hover:text-[#F8F6F0] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
