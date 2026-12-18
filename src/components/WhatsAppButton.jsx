import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';
import { SocialIcon } from './SocialIcon';

/**
 * Sticky Bottom-Right WhatsApp Button
 * Uses centrally configured phone number & pre-filled introductory message.
 * When unconfigured, opens a clean status popover routing to /contact rather
 * than acting as a dead/broken button.
 */
export default function WhatsAppButton() {
  const waUrl = getWhatsAppUrl();
  const [noticeOpen, setNoticeOpen] = useState(false);

  if (waUrl) {
    return (
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Mirai on WhatsApp"
        title="Chat on WhatsApp"
        className="whatsapp-fab group inline-flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-mirai-accent/70 bg-mirai-burgundy text-mirai-text shadow-mirai-fab transition-all duration-300 ease-editorial hover:scale-105 hover:bg-mirai-accent hover:border-white/50"
      >
        <SocialIcon name="whatsapp" className="w-6 h-6" />
      </a>
    );
  }

  return (
    <div className="whatsapp-fab flex flex-col items-end gap-3">
      {noticeOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp contact setup"
          className="w-72 rounded-lg border border-white/15 bg-mirai-surface p-4 text-xs text-mirai-muted shadow-2xl"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="font-mono-label text-mirai-accent">WhatsApp Direct</span>
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              aria-label="Close WhatsApp notice"
              className="text-mirai-subtle hover:text-mirai-text"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 leading-relaxed">
            WhatsApp number is awaiting configuration in{' '}
            <code className="text-mirai-text">src/config/siteConfig.js</code>. Meanwhile, send your brief directly.
          </p>
          <Link
            to="/contact"
            onClick={() => setNoticeOpen(false)}
            className="mt-3 inline-flex items-center gap-1.5 font-semibold text-mirai-text hover:text-mirai-accent transition-colors"
          >
            <span>Open Contact Form</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={() => setNoticeOpen((prev) => !prev)}
        aria-expanded={noticeOpen}
        aria-label="WhatsApp contact options"
        title="WhatsApp Contact"
        className="inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-mirai-accent/70 bg-mirai-burgundy text-mirai-text shadow-mirai-fab transition-all duration-300 ease-editorial hover:scale-105 hover:bg-mirai-accent hover:border-white/50"
      >
        <SocialIcon name="whatsapp" className="w-6 h-6" />
      </button>
    </div>
  );
}
