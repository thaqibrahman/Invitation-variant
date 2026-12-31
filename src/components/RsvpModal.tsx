import React, { useEffect, useState } from 'react';
import type { WeddingConfig } from '../data/wedding';
import { CornerFiligree, FineDivider } from './Ornaments';

interface RsvpModalProps {
  data: WeddingConfig;
  isOpen: boolean;
  onClose: () => void;
}

type Attendance = 'accepts' | 'declines';

export const RsvpModal: React.FC<RsvpModalProps> = ({ data, isOpen, onClose }) => {
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<Attendance>('accepts');
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!guestName.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="reply-card">
        <CornerFiligree className="corner-filigree--tl" />
        <CornerFiligree className="corner-filigree--br" />

        <button
          type="button"
          className="reply-card__close"
          onClick={onClose}
          aria-label="Close reply card"
        >
          ×
        </button>

        {submitted ? (
          <div className="reply-card__success">
            <span className="eyebrow">Thank you</span>
            <h2 id="rsvp-modal-title" className="reply-card__title">
              {attendance === 'accepts' ? 'We cannot wait to celebrate' : 'You will be warmly missed'}
            </h2>
            <FineDivider className="reply-divider" />
            <p className="reply-card__message">
              {attendance === 'accepts'
                ? `${guestName}, ${guests === 1 ? '1 seat has' : `${guests} seats have`} been noted for ${data.partnerOne.firstName} & ${data.partnerTwo.firstName}'s engagement.`
                : `Thank you for letting us know, ${guestName}. Sending you our warmest regards.`}
            </p>
            <p className="reply-card__demo-note">
              Template preview — connect this form to your preferred email or RSVP service.
            </p>
            <button type="button" className="btn-primary" onClick={handleResetAndClose}>
              Return to Invitation
            </button>
          </div>
        ) : (
          <form className="reply-card__form" onSubmit={handleSubmit}>
            <span className="eyebrow">{data.rsvp.deadline}</span>
            <h2 id="rsvp-modal-title" className="reply-card__title">
              Reply Card
            </h2>
            <FineDivider className="reply-divider" />

            <label className="field">
              <span className="field__label">Full Name(s)</span>
              <input
                type="text"
                required
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
                placeholder="e.g. Clara & Matteo Conti"
                autoFocus
              />
            </label>

            <fieldset className="field field--fieldset">
              <legend className="field__label">Response</legend>
              <div className="choice-grid">
                <button
                  type="button"
                  className={`choice-pill ${attendance === 'accepts' ? 'is-active' : ''}`}
                  onClick={() => setAttendance('accepts')}
                >
                  Joyfully Accepts
                </button>
                <button
                  type="button"
                  className={`choice-pill ${attendance === 'declines' ? 'is-active' : ''}`}
                  onClick={() => setAttendance('declines')}
                >
                  Regretfully Declines
                </button>
              </div>
            </fieldset>

            {attendance === 'accepts' && (
              <label className="field">
                <span className="field__label">Number of Guests</span>
                <select
                  value={guests}
                  onChange={(event) => setGuests(Number(event.target.value))}
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests</option>
                </select>
              </label>
            )}

            <label className="field">
              <span className="field__label">Dietary Note or Song Request</span>
              <textarea
                rows={2}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Optional note for the couple"
              />
            </label>

            <button type="submit" className="btn-primary reply-card__submit">
              Send Response
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
