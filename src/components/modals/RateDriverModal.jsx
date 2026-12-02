import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const RateDriverModal = () => {
  const { modalState, closeAllModals, showToast } = useApp();
  const [rating, setRating] = useState(5);
  const [selectedChips, setSelectedChips] = useState(['⚡ Très ponctuel', '🤝 Courtois & Pro']);
  const [comment, setComment] = useState('Livraison très rapide, colis manipulé avec beaucoup de soin. Je recommande vivement ce transporteur !');

  const isOpen = modalState.rate;

  if (!isOpen) return null;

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
              <i className="fa-solid fa-star"></i>
            </div>
            <div>
              <h3 className="modal-title">Évaluer votre livraison</h3>
              <p className="modal-subtitle">Votre avis aide les autres clients O'liv Maroc</p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={closeAllModals}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ textAlign: 'center' }}>
            <div className="star-rating-box">
              {[1, 2, 3, 4, 5].map((star) => (
                <i
                  key={star}
                  className={`fa-solid fa-star ${star <= rating ? 'active' : ''}`}
                  onClick={() => setRating(star)}
                  style={{ cursor: 'pointer', fontSize: '1.8rem', margin: '0 4px', color: star <= rating ? '#eab308' : '#e2e8f0' }}
                ></i>
              ))}
            </div>

            <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem', marginTop: '0.5rem' }}>
              {getRatingText()}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', marginBottom: '1.25rem' }}>
              {['⚡ Très ponctuel', '🛡️ Colis intact', '🤝 Courtois & Pro', '📞 Bonne communication'].map((chip) => (
                <span
                  key={chip}
                  className={`meta-chip size-badge ${selectedChips.includes(chip) ? 'selected' : ''}`}
                  style={{
                    cursor: 'pointer',
                    background: selectedChips.includes(chip) ? '#ecfdf5' : '#f4f4f5',
                    color: selectedChips.includes(chip) ? '#047857' : '#71717a',
                    border: selectedChips.includes(chip) ? '1px solid #10b981' : '1px solid #e4e4e7'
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
              ></textarea>
            </div>
          </div>

          <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button type="button" className="btn btn-outline" onClick={closeAllModals}>
              Passer
            </button>
            <button type="submit" className="btn btn-black">
              <i className="fa-solid fa-check"></i> Publier mon avis
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RateDriverModal;
