import React, { useRef, useState } from 'react';
import type { WeddingConfig } from '../data/wedding';
import { downloadWeddingCalendar } from '../utils/calendar';
import { useCountdown } from '../utils/useCountdown';
import {
  BotanicalSprig,
  CornerFiligree,
  FineDivider,
  MonogramCrest,
} from './Ornaments';

interface InvitationCardProps {
  data: WeddingConfig;
}

function padTwo(value: number): string {
  return value.toString().padStart(2, '0');
}

export const InvitationCard: React.FC<InvitationCardProps> = ({ data }) => {
  const countdown = useCountdown(data.date.iso);
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const folioRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !folioRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = folioRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 2.1, ry: px * 2.1 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(data.venue.fullAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = data.venue.fullAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <main className="suite-shell" aria-label="Engagement invitation suite">
      <div
        className="folio-perspective"
        ref={folioRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <article
          className="invitation-folio"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Decorative corner filigree accents */}
          <CornerFiligree className="corner-filigree--tl" />
          <CornerFiligree className="corner-filigree--tr" />
          <CornerFiligree className="corner-filigree--bl" />
          <CornerFiligree className="corner-filigree--br" />

          {/* INNER ARCH HERO CARD */}
          <header className="hero-panel">
            <div className="arch-frame">
              <div className="arch-frame__inner">
                <p className="bismillah bismillah--card" dir="rtl" lang="ar">
                  {data.bismillah}
                </p>
                <p className="bismillah-translation">{data.bismillahTranslation}</p>
                <span className="eyebrow">{data.editionLabel}</span>

                <MonogramCrest
                  firstInitial={data.partnerOne.initial}
                  secondInitial={data.partnerTwo.initial}
                  year={data.date.year}
                />

                <p className="hosts-line">{data.invitationLead}</p>
                <p className="request-line">{data.requestLine}</p>

                <h1 className="couple-names">
                  {data.partnerOne.firstName && (
                    <span className="couple-names__first">{data.partnerOne.firstName}</span>
                  )}
                  {data.partnerOne.qualification && data.partnerOne.qualification.length > 0 && (
                    <span className="couple-names__qualification">
                      {data.partnerOne.qualification.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </span>
                  )}
                  {data.partnerOne.parentsLine && (
                    <span className="couple-names__parents">{data.partnerOne.parentsLine}</span>
                  )}
                  <span className="couple-names__amp">with</span>
                  <span className="couple-names__second">{data.partnerTwo.firstName}</span>
                  {data.partnerTwo.qualification && data.partnerTwo.qualification.length > 0 && (
                    <span className="couple-names__qualification">
                      {data.partnerTwo.qualification.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </span>
                  )}
                  {data.partnerTwo.parentsLine && (
                    <span className="couple-names__parents">{data.partnerTwo.parentsLine}</span>
                  )}
                </h1>

                <FineDivider className="hero-divider" />

                <div className="date-emblem" aria-label={`${data.date.dayOfWeek}, ${data.date.month} ${data.date.day}, ${data.date.year}`}>
                  <div className="date-emblem__side">
                    <span className="date-emblem__label">{data.date.dayOfWeek}</span>
                    <span className="date-emblem__sub">{data.date.month}</span>
                  </div>
                  <div className="date-emblem__day">{data.date.day}</div>
                  <div className="date-emblem__side">
                    <span className="date-emblem__label">{data.date.year}</span>
                    <span className="date-emblem__sub">{data.date.timezoneLabel}</span>
                  </div>
                </div>

                <p className="hijri-date">{data.date.hijriDisplay}</p>

                <p className="time-line">{data.date.timeDisplay}</p>

                <div className="hero-venue">
                  <strong className="hero-venue__name">{data.venue.name}</strong>
                  <span className="hero-venue__city">{data.venue.cityShort}</span>
                </div>

                <BotanicalSprig className="hero-sprig" />
              </div>
            </div>

            <blockquote className="editorial-quote">
              <p>“{data.quote.text}”</p>
              <cite>— {data.quote.attribution}</cite>
            </blockquote>
          </header>

          {/* COUNTDOWN STRIP */}
          <section className="card-section countdown-section" aria-label="Countdown to the engagement">
            <span className="eyebrow">Until the engagement</span>
            {countdown.isPast ? (
              <p className="countdown-complete">The celebration has begun — thank you for joining us.</p>
            ) : (
              <div className="countdown-grid" role="timer" aria-live="off">
                <div className="countdown-cell">
                  <span className="countdown-cell__num">{padTwo(countdown.days)}</span>
                  <span className="countdown-cell__label">Days</span>
                </div>
                <span className="countdown-sep" aria-hidden="true">:</span>
                <div className="countdown-cell">
                  <span className="countdown-cell__num">{padTwo(countdown.hours)}</span>
                  <span className="countdown-cell__label">Hours</span>
                </div>
                <span className="countdown-sep" aria-hidden="true">:</span>
                <div className="countdown-cell">
                  <span className="countdown-cell__num">{padTwo(countdown.minutes)}</span>
                  <span className="countdown-cell__label">Minutes</span>
                </div>
                <span className="countdown-sep" aria-hidden="true">:</span>
                <div className="countdown-cell">
                  <span className="countdown-cell__num">{padTwo(countdown.seconds)}</span>
                  <span className="countdown-cell__label">Seconds</span>
                </div>
              </div>
            )}
          </section>

          <FineDivider className="section-divider" />

          {/* VENUE */}
          <section className="card-section details-spread" aria-label="Venue">
            <div className="detail-card">
              <span className="eyebrow">Where</span>
              <h2 className="detail-card__title">{data.venue.name}</h2>
              <p className="detail-card__subline">{data.venue.subline}</p>
              <address className="detail-card__address">
                {data.venue.addressLine1}
                <br />
                {data.venue.addressLine2}
              </address>

              <div className="detail-card__actions">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => downloadWeddingCalendar(data)}
                >
                  Save to Calendar
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={handleCopyAddress}
                >
                  {copied ? 'Address Copied' : 'Copy Address'}
                </button>
              </div>
            </div>
          </section>

          <FineDivider className="section-divider" />

          {/* REPLY CARD CALLOUT & FOOTER */}
          <footer className="rsvp-panel">
            <BotanicalSprig className="rsvp-sprig" />
            <span className="eyebrow">With Warm Regards</span>
            <h2 className="rsvp-panel__title">{data.rsvp.deadline}</h2>
            <p className="rsvp-panel__note">{data.rsvp.note}</p>

            <div className="folio-footer">
              <span>{data.closingLine}</span>
            </div>
          </footer>
        </article>
      </div>
    </main>
  );
};
