import { useState } from 'react';
import { Check, Star, X } from 'lucide-react';
import { useModals, useToastActions } from '../../hooks/useUI';

export const RateDriverModal = () => {
  const { modalState, closeAllModals } = useModals();
  const { showToast } = useToastActions();

  const [rating, setRating] = useState(5);
  const [selectedChips, setSelectedChips] = useState(['Très ponctuel', 'Courtois & Pro']);
  const [comment, setComment] = useState('Livraison très rapide, colis manipulé avec beaucoup de soin. Je recommande vivement ce transporteur !');

  if (!modalState.rate) return null;

  const toggleChip = (label) => {
    setSelectedChips((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Avis enregistré !', `Merci ! Votre note de ${rating}.0/5 a été transmise avec succès.`, 'success');
    closeAllModals();
  };

  const getRatingText = () => {
    if (rating === 5) return '5.0 / 5 — Excellent service !';
    if (rating === 4) return '4.0 / 5 — Très bon service !';
    if (rating === 3) return '3.0 / 5 — Service correct';
    return `${rating}.0 / 5 — À améliorer`;
  };

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeAllModals()}>
      <div className="modal-container" style={{ maxWidth: '480px' }}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon-badge" style={{ background: '#f4f4f5', color: '#059669' }}>
              <Star size={18} />
            </div>
            <div>
              <h3 className="modal-title">Évaluer votre livraison</h3>
              <p className="modal-subtitle">Votre avis aide les autres clients O&apos;liv Maroc</p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={closeAllModals}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ textAlign: 'center' }}>
            <div className="star-rating-box" style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  style={{ cursor: 'pointer', background: 'none', border: 'none', padding: '2px' }}
                  aria-label={`${star} étoiles`}
                >
                  <Star
                    size={28}
                    color={star <= rating ? '#eab308' : '#cbd5e1'}
                    fill={star <= rating ? '#eab308' : 'none'}
                  />
                </button>
              ))}
            </div>

            <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem', marginTop: '0.5rem' }}>
              {getRatingText()}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', marginBottom: '1.25rem' }}>
              {['Très ponctuel', 'Colis intact', 'Courtois & Pro', 'Bonne communication'].map((chip) => (
                <span
                  key={chip}
                  className={`meta-chip size-badge ${selectedChips.includes(chip) ? 'selected' : ''}`}
                  style={{
                    cursor: 'pointer',
                    background: selectedChips.includes(chip) ? '#ecfdf5' : '#f4f4f5',
                    color: selectedChips.includes(chip) ? '#047857' : '#71717a',
                    border: selectedChips.includes(chip) ? '1px solid #10b981' : '1px solid #e4e4e7',
                  }}
                  onClick={() => toggleChip(chip)}
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label">Votre commentaire pour le livreur</label>
              <textarea
                className="form-textarea"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="3"
                placeholder="Décrivez votre expérience avec le transporteur..."
              />
            </div>
          </div>

          <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button type="button" className="btn btn-outline" onClick={closeAllModals}>
              Passer
            </button>
            <button type="submit" className="btn btn-black">
              <Check size={15} /> Publier mon avis
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RateDriverModal;
