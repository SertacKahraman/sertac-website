import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '74d34d76-6e47-4846-ae9d-a746426ac8c3';

interface ContactPageProps {
    onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
    const { t, language } = useLanguage();
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [honeypot, setHoneypot] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const isSubmitting = status === 'submitting';
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const canSubmit = isValidEmail && message.trim().length >= 10 && !isSubmitting;

    const clearError = () => {
        if (status === 'error') {
            setStatus('idle');
            setErrorMessage(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedEmail = email.trim();
        const trimmedMessage = message.trim();

        if (!isValidEmail || trimmedMessage.length < 10 || isSubmitting) return;

        // Silent bot trap
        if (honeypot.trim().length > 0) {
            setStatus('success');
            setEmail('');
            setMessage('');
            return;
        }

        setStatus('submitting');
        setErrorMessage(null);

        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 12000);

        try {
            const response = await fetch(WEB3FORMS_ENDPOINT, {
                method: 'POST',
                signal: controller.signal,
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    email: trimmedEmail,
                    replyto: trimmedEmail,
                    subject: `Portfolio Contact — ${trimmedEmail}`,
                    from_name: 'Sertaç Kahraman Portfolio',
                    message: trimmedMessage,
                    botcheck: false,
                }),
            });

            let data: { success?: boolean; message?: string } = {};
            try {
                data = await response.json();
            } catch {
                // Non-JSON response fallback handled below
            }

            if (response.ok && data.success) {
                setStatus('success');
                setEmail('');
                setMessage('');
                return;
            }

            setErrorMessage(t('contact_error'));
            setStatus('error');
        } catch {
            setErrorMessage(t('contact_error'));
            setStatus('error');
        } finally {
            window.clearTimeout(timeoutId);
        }
    };

    return (
        <div>
            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* Title Header */}
            <div className="screen-line-bottom relative w-full px-4 py-1">
                <p className="text-xl font-medium text-neutral-400 sm:text-2xl">
                    {t('contact_title')}
                </p>
            </div>
            <h1 className="screen-line-bottom relative px-4 py-1.5 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
                {t('contact_headline')}
            </h1>

            {/* Back Button & Status Badge */}
            <div className="screen-line-bottom relative flex items-center justify-between gap-3 p-2">
                <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 inline-flex h-7 shrink-0 items-center gap-2 rounded-md px-1 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-left size-4"
                        aria-hidden="true"
                    >
                        <path d="m12 19-7-7 7-7" />
                        <path d="M19 12H5" />
                    </svg>
                    <span>{t('nav_home')}</span>
                </button>
                <span className="border-border bg-muted/30 text-muted-foreground rounded-full border px-3 py-1 text-xs font-medium sm:text-sm">
                    <span>{t('contact_open_work')}</span>
                </span>
            </div>

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* Fastest Routes */}
            <div className="screen-line-bottom relative flex w-full items-center justify-between gap-4 px-4 py-1">
                <h2 className="scroll-mt-20 text-xl font-normal tracking-tight sm:text-2xl">
                    {t('contact_fastest_routes')}
                </h2>
            </div>
            <div className="grid grid-cols-1 gap-2 px-4 py-5 sm:grid-cols-2 sm:px-6">
                <a
                    href={language === 'tr' ? '/docs/sertac-kahraman-cv-tr.pdf' : '/docs/sertac-kahraman-cv-en.pdf'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group focus-visible:ring-ring/50 flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left outline-none transition-all focus-visible:ring-[3px] bg-foreground text-background hover:opacity-90"
                >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-background/15">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-calendar size-4"
                            aria-hidden="true"
                        >
                            <path d="M8 2v4" />
                            <path d="M16 2v4" />
                            <rect width="18" height="18" x="3" y="4" rx="2" />
                            <path d="M3 10h18" />
                        </svg>
                    </span>
                    <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">
                            {t('contact_cv_title')}
                        </span>
                        <span className="block truncate text-xs text-background/70">
                            {t('contact_cv_sub')}
                        </span>
                    </span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                    >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                    </svg>
                </a>

                <a
                    href="https://www.linkedin.com/in/serta%C3%A7-kahraman-7b6459294/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group focus-visible:ring-ring/50 flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left outline-none transition-all focus-visible:ring-[3px] border-border bg-background border hover:border-neutral-400 dark:hover:border-neutral-600"
                >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                        </svg>
                    </span>
                    <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">
                            {language === 'tr' ? "LinkedIn'den ulaş" : 'Connect on LinkedIn'}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">Sertaç Kahraman</span>
                    </span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                    >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                    </svg>
                </a>
            </div>

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* Message Form */}
            <div className="screen-line-bottom relative flex w-full items-center justify-between gap-4 px-4 py-1">
                <h2 className="scroll-mt-20 text-xl font-normal tracking-tight sm:text-2xl">
                    {t('contact_send_msg')}
                </h2>
            </div>
            <div className="px-4 py-5 sm:px-6">
                <p className="text-muted-foreground mb-5 max-w-prose text-sm leading-relaxed">
                    {t('contact_msg_intro')}
                </p>

                {status === 'success' ? (
                    <div className="contact-success-card" role="status" aria-live="polite">
                        <span className="contact-success-icon" aria-hidden="true">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M20 6 9 17l-5-5" />
                            </svg>
                        </span>
                        <p className="text-sm font-semibold text-foreground">
                            {t('contact_success')}
                        </p>
                        <button
                            type="button"
                            onClick={() => setStatus('idle')}
                            className="border-border bg-background hover:bg-muted text-muted-foreground hover:text-foreground mt-1 inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors cursor-pointer"
                        >
                            {t('contact_btn_another')}
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Honeypot anti-spam field */}
                        <input
                            type="text"
                            name="botcheck"
                            value={honeypot}
                            onChange={(e) => setHoneypot(e.target.value)}
                            tabIndex={-1}
                            autoComplete="off"
                            aria-hidden="true"
                            className="contact-honeypot"
                        />

                        <div className="space-y-2">
                            <label
                                data-slot="label"
                                className="flex items-center gap-2 text-sm leading-none font-medium select-none"
                                htmlFor="contact-email"
                            >
                                {t('contact_lbl_email')}
                            </label>
                            <input
                                type="email"
                                id="contact-email"
                                name="email"
                                required
                                disabled={isSubmitting}
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    clearError();
                                }}
                                autoComplete="email"
                                placeholder="you@example.com"
                                className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] disabled:opacity-50"
                            />
                        </div>

                        <div className="space-y-2">
                            <label
                                data-slot="label"
                                className="flex items-center gap-2 text-sm leading-none font-medium select-none"
                                htmlFor="contact-message"
                            >
                                {t('contact_lbl_msg')}
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                required
                                disabled={isSubmitting}
                                rows={6}
                                value={message}
                                onChange={(e) => {
                                    setMessage(e.target.value);
                                    clearError();
                                }}
                                placeholder={t('contact_ph_msg')}
                                className="border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 dark:bg-input/30 flex field-sizing-content w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] md:text-sm min-h-32 resize-none disabled:opacity-50"
                            />
                            <p className="text-muted-foreground text-xs">
                                <span>{t('contact_msg_hint')}</span>
                            </p>
                        </div>

                        {status === 'error' && errorMessage && (
                            <div className="contact-error-box" role="alert">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="mt-0.5 shrink-0"
                                    aria-hidden="true"
                                >
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" x2="12" y1="8" y2="12" />
                                    <line x1="12" x2="12.01" y1="16" y2="16" />
                                </svg>
                                <div>
                                    <p>{errorMessage}</p>
                                    <a
                                        href={`mailto:sertackahraman2@gmail.com?subject=${encodeURIComponent(`Portfolio Contact from ${email.trim()}`)}&body=${encodeURIComponent(message.trim())}`}
                                        className="contact-error-link mt-1 inline-block font-medium"
                                    >
                                        sertackahraman2@gmail.com
                                    </a>
                                </div>
                            </div>
                        )}

                        <div className="space-y-2 pt-1">
                            <button
                                type="submit"
                                disabled={!canSubmit}
                                data-slot="button"
                                className="inline-flex items-center justify-center gap-2 whitespace-nowrap outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] shadow-xs hover:bg-primary/90 px-4 py-2 bg-foreground text-background h-11 w-full rounded-md text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-45 cursor-pointer"
                            >
                                {isSubmitting ? (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="size-4 animate-spin"
                                        aria-hidden="true"
                                    >
                                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                                    </svg>
                                ) : (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-send size-4"
                                        aria-hidden="true"
                                    >
                                        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                                        <path d="m21.854 2.147-10.94 10.939" />
                                    </svg>
                                )}
                                <span>{isSubmitting ? t('contact_btn_sending') : t('contact_btn_send')}</span>
                            </button>
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
                                <p className="text-muted-foreground ml-auto">
                                    {t('contact_email_direct')}
                                </p>
                            </div>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};
