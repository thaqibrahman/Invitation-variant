import React from 'react';
import type { WeddingConfig } from '../data/wedding';
import { WaxSealArt } from './Ornaments';

interface EnvelopeRevealProps {
  data: WeddingConfig;
  isOpening: boolean;
  onOpen: () => void;
}

export const EnvelopeReveal: React.FC<EnvelopeRevealProps> = ({
  data,
  isOpening,
  onOpen,
}) => {
  const hasPartnerOne = Boolean(data.partnerOne.firstName.trim());
  const coupleLabel = hasPartnerOne
    ? `${data.partnerOne.firstName} and ${data.partnerTwo.firstName}`
    : data.partnerTwo.firstName;

  return (
    <section
      className={`envelope-stage ${isOpening ? 'is-opening' : ''}`}
      aria-label="Engagement invitation envelope"
    >
      <div className="envelope-caption">
        <p className="bismillah bismillah--envelope" dir="rtl" lang="ar">
          {data.bismillah}
        </p>
        <span className="eyebrow">{data.editionLabel}</span>
        <p className="envelope-caption__names">
          {hasPartnerOne ? (
            <>
              {data.partnerOne.firstName} <em>&amp;</em> {data.partnerTwo.firstName}
            </>
          ) : (
            data.partnerTwo.firstName
          )}
        </p>
      </div>

      <div className="envelope-wrapper">
        <div
          className={`envelope ${isOpening ? 'is-opening' : ''}`}
          role="group"
          aria-label={`Sealed envelope for ${coupleLabel}'s engagement`}
        >
          {/* Back body */}
          <div className="envelope__back" aria-hidden="true" />

          {/* Peek-out invitation insert card */}
          <div className="envelope__letter" aria-hidden="true">
            <div className="envelope__letter-frame">
              <span className="envelope__letter-eyebrow">{data.date.month} {data.date.day} · {data.date.year}</span>
              <span className="envelope__letter-names">
                {hasPartnerOne && (
                  <>
                    {data.partnerOne.firstName}
                    <span className="envelope__letter-amp">&amp;</span>
                  </>
                )}
                {data.partnerTwo.firstName}
              </span>
              <span className="envelope__letter-city">{data.venue.cityShort}</span>
            </div>
          </div>

          {/* Side and bottom folded pocket flaps */}
          <div className="envelope__pocket-left" aria-hidden="true" />
          <div className="envelope__pocket-right" aria-hidden="true" />
          <div className="envelope__pocket-bottom" aria-hidden="true" />

          {/* Subtle archival postmark on envelope face */}
          <div className="envelope__address" aria-hidden="true">
            <span className="envelope__address-label">For our dearest guests</span>
            <span className="envelope__address-sub">
              {data.venue.cityShort} · {data.date.year}
            </span>
          </div>

          {/* Animated 3D top flap */}
          <div className="envelope__flap" aria-hidden="true">
            <div className="envelope__flap-outer" />
            <div className="envelope__flap-inner" />
          </div>

          {/* Interactive wax seal button */}
          <button
            type="button"
            className="wax-seal"
            onClick={onOpen}
            disabled={isOpening}
            aria-label={`Break wax seal to open ${coupleLabel}'s engagement invitation`}
          >
            <WaxSealArt
              firstInitial={data.partnerOne.initial}
              secondInitial={data.partnerTwo.initial}
            />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="open-prompt"
        onClick={onOpen}
        disabled={isOpening}
      >
        <span>{isOpening ? 'Opening invitation' : 'Tap the wax seal to open'}</span>
        <span className="open-prompt__line" aria-hidden="true" />
      </button>
    </section>
  );
};
