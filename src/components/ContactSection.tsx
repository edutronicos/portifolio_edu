import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PROFILE_LINKS, UI_COPY } from '../data/translations';
import type { Lang } from '../types/portfolio';

interface ContactSectionProps {
  lang: Lang;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const t = UI_COPY[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedFormatted, setCopiedFormatted] = useState(false);
  const [dispatchedInfo, setDispatchedInfo] = useState<{
    channel: 'email' | 'whatsapp';
    href: string;
    formattedText: string;
  } | null>(null);

  const selectedTopicLabel = t.contact.topics[topic] ?? t.contact.topics[0];

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = t.contact.validationName;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = t.contact.validationEmail;
    }
    if (message.trim().length < 10) {
      nextErrors.message = t.contact.validationMessage;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMessagePayload = () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    const subject =
      lang === 'pt'
        ? `[Portfólio] ${selectedTopicLabel} — ${cleanName}`
        : `[Portfolio] ${selectedTopicLabel} — ${cleanName}`;

    const body =
      lang === 'pt'
        ? `Olá Eduardo,\n\nNome: ${cleanName}\nE-mail: ${cleanEmail}\nAssunto: ${selectedTopicLabel}\n\nMensagem:\n${cleanMessage}`
        : `Hi Eduardo,\n\nName: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${selectedTopicLabel}\n\nMessage:\n${cleanMessage}`;

    const mailtoHref = `mailto:${PROFILE_LINKS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    const whatsappHref = `https://wa.me/${PROFILE_LINKS.whatsappNumber}?text=${encodeURIComponent(
      body
    )}`;

    return { body, mailtoHref, whatsappHref };
  };

  const triggerLink = (href: string, openInNewTab: boolean) => {
    const anchor = document.createElement('a');
    anchor.href = href;
    if (openInNewTab) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleDispatch = (channel: 'email' | 'whatsapp') => {
    if (!validate()) return;
    const { body, mailtoHref, whatsappHref } = buildMessagePayload();
    const href = channel === 'email' ? mailtoHref : whatsappHref;
    setDispatchedInfo({ channel, href, formattedText: body });
    triggerLink(href, channel === 'whatsapp');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    handleDispatch('email');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyFormatted = async () => {
    if (!dispatchedInfo) return;
    try {
      await navigator.clipboard.writeText(dispatchedInfo.formattedText);
      setCopiedFormatted(true);
      window.setTimeout(() => setCopiedFormatted(false), 2200);
    } catch {
      setCopiedFormatted(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic(0);
    setMessage('');
    setErrors({});
    setDispatchedInfo(null);
  };

  const directWhatsappHref = `https://wa.me/${PROFILE_LINKS.whatsappNumber}?text=${encodeURIComponent(
    lang === 'pt'
      ? 'Olá Eduardo! Vi seu portfólio e gostaria de conversar.'
      : 'Hi Eduardo! I saw your portfolio and would like to connect.'
  )}`;

  return (
    <section
      id="contato"
      className="py-16 lg:py-20 bg-[#F7F9FA] dark:bg-[#0B131E]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-2xl mb-10">
          <p className="font-mono text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE]">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1D33] dark:text-[#F1F5F9]">
            {t.contact.title}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#526A80] dark:text-[#8FA3B8]">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 bg-white dark:bg-[#111C2B] border border-[#DCE5EA] dark:border-[#22344A] rounded-2xl p-6 space-y-5 shadow-xs">
            <h3 className="font-display text-base font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
              {t.contact.directChannels}
            </h3>

            <div className="divide-y divide-[#DCE5EA] dark:divide-[#22344A]">
              <div className="py-3.5 first:pt-0 space-y-1.5">
                <p className="text-xs font-medium text-[#526A80] dark:text-[#8FA3B8]">
                  {lang === 'pt' ? 'E-mail' : 'Email'}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE_LINKS.email}`}
                    className="font-mono text-sm font-medium text-[#0B1D33] dark:text-[#F1F5F9] hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] transition-colors break-all"
                  >
                    {PROFILE_LINKS.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-[#EEF3F6] dark:bg-[#162436] text-[#0B1D33] dark:text-[#F1F5F9] hover:bg-[#DCE5EA] dark:hover:bg-[#22344A] transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0E7C86] dark:text-[#2CC2CE]" />
                        <span>{t.contact.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.contact.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="py-3.5 space-y-1.5">
                <p className="text-xs font-medium text-[#526A80] dark:text-[#8FA3B8]">
                  WhatsApp
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-sm font-medium text-[#0B1D33] dark:text-[#F1F5F9] tabular-nums">
                    {PROFILE_LINKS.phoneDisplay}
                  </span>
                  <a
                    href={directWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE] hover:underline whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{t.contact.whatsappDirect}</span>
                  </a>
                </div>
              </div>

              <div className="py-3.5 space-y-2">
                <p className="text-xs font-medium text-[#526A80] dark:text-[#8FA3B8]">
                  LinkedIn
                </p>
                <a
                  href={PROFILE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-sm font-medium text-[#0B1D33] dark:text-[#F1F5F9] hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] transition-colors"
                >
                  <span>linkedin.com/in/edutronicos</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <div className="py-3.5 space-y-1.5">
                <p className="text-xs font-medium text-[#526A80] dark:text-[#8FA3B8]">
                  {t.contact.githubNote}
                </p>
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-sm text-[#334E68] dark:text-[#C5D3E2] hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] transition-colors"
                >
                  <span>github.com/edutronicos</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <div className="py-3.5 last:pb-0 space-y-1">
                <p className="text-xs font-medium text-[#526A80] dark:text-[#8FA3B8]">
                  {lang === 'pt' ? 'Localização' : 'Location'}
                </p>
                <p className="text-sm font-medium text-[#0B1D33] dark:text-[#F1F5F9]">
                  {PROFILE_LINKS.location[lang]}
                </p>
              </div>
            </div>

            <a
              href={PROFILE_LINKS.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              download="Curriculo-Eduardo-Guimaraes.pdf"
              className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#0B1D33] dark:text-[#F1F5F9] bg-[#EEF3F6] dark:bg-[#162436] hover:bg-[#DCE5EA] dark:hover:bg-[#22344A] rounded-lg transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#0E7C86] dark:text-[#2CC2CE]" />
              <span>{t.contact.downloadCv}</span>
            </a>
          </div>

          {/* Simple Validated Contact Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#111C2B] border border-[#DCE5EA] dark:border-[#22344A] rounded-2xl p-6 shadow-xs">
            <div className="space-y-1 mb-5">
              <h3 className="font-display text-base font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
                {t.contact.formTitle}
              </h3>
              <p className="text-sm text-[#526A80] dark:text-[#8FA3B8]">
                {t.contact.formSubtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#0B1D33] dark:text-[#F1F5F9]"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.contact.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg bg-[#F7F9FA] dark:bg-[#0B131E] text-[#0B1D33] dark:text-[#F1F5F9] placeholder:text-[#8FA3B8] border border-[#DCE5EA] dark:border-[#22344A] focus:outline-none focus:border-[#0E7C86] dark:focus:border-[#2CC2CE] transition-colors"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#0B1D33] dark:text-[#F1F5F9]"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder={t.contact.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg bg-[#F7F9FA] dark:bg-[#0B131E] text-[#0B1D33] dark:text-[#F1F5F9] placeholder:text-[#8FA3B8] border border-[#DCE5EA] dark:border-[#22344A] focus:outline-none focus:border-[#0E7C86] dark:focus:border-[#2CC2CE] transition-colors"
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-[#0B1D33] dark:text-[#F1F5F9]"
                >
                  {t.contact.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg bg-[#F7F9FA] dark:bg-[#0B131E] text-[#0B1D33] dark:text-[#F1F5F9] border border-[#DCE5EA] dark:border-[#22344A] focus:outline-none focus:border-[#0E7C86] dark:focus:border-[#2CC2CE] transition-colors"
                >
                  {t.contact.topics.map((item, idx) => (
                    <option key={item} value={idx}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#0B1D33] dark:text-[#F1F5F9]"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder={t.contact.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F7F9FA] dark:bg-[#0B131E] text-[#0B1D33] dark:text-[#F1F5F9] placeholder:text-[#8FA3B8] border border-[#DCE5EA] dark:border-[#22344A] focus:outline-none focus:border-[#0E7C86] dark:focus:border-[#2CC2CE] transition-colors resize-y"
                />
                {errors.message && (
                  <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#0E7C86] hover:bg-[#0A626B] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{t.contact.sendEmail}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDispatch('whatsapp')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#0B1D33] dark:text-[#F1F5F9] bg-[#EEF3F6] dark:bg-[#162436] border border-[#DCE5EA] dark:border-[#22344A] hover:border-[#0E7C86] dark:hover:border-[#2CC2CE] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4 shrink-0 text-[#0E7C86] dark:text-[#2CC2CE]" />
                  <span>{t.contact.sendWhatsapp}</span>
                </button>
              </div>
            </form>

            {dispatchedInfo && (
              <div
                role="status"
                className="mt-5 pt-4 border-t border-[#DCE5EA] dark:border-[#22344A] space-y-2.5"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1D33] dark:text-[#F1F5F9]">
                  <Check className="w-4 h-4 text-[#0E7C86] dark:text-[#2CC2CE] shrink-0" />
                  <span>{t.contact.readyBannerTitle}</span>
                </div>
                <p className="text-xs leading-relaxed text-[#526A80] dark:text-[#8FA3B8]">
                  {t.contact.readyBannerText}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={dispatchedInfo.href}
                    target={
                      dispatchedInfo.channel === 'whatsapp' ? '_blank' : undefined
                    }
                    rel={
                      dispatchedInfo.channel === 'whatsapp'
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE] hover:underline"
                  >
                    <span>
                      {dispatchedInfo.channel === 'email'
                        ? t.contact.sendEmail
                        : t.contact.sendWhatsapp}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#334155]">
                    •
                  </span>

                  <button
                    type="button"
                    onClick={handleCopyFormatted}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1D33] dark:text-[#F1F5F9] hover:text-[#0E7C86] dark:hover:text-[#2CC2CE]"
                  >
                    {copiedFormatted ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0E7C86] dark:text-[#2CC2CE]" />
                        <span>{t.contact.copiedFormatted}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.contact.copyFormatted}</span>
                      </>
                    )}
                  </button>

                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#334155]">
                    •
                  </span>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-medium text-[#526A80] dark:text-[#8FA3B8] hover:text-[#0B1D33] dark:hover:text-[#F1F5F9]"
                  >
                    {t.contact.resetForm}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
