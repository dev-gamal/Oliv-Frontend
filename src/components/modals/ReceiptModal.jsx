import { Printer, Receipt, X } from 'lucide-react';
import { useDeliveries } from '../../hooks/useDeliveries';
import { useModals } from '../../hooks/useUI';
import { INITIAL_DRIVERS } from '../../data/mockData';
import logoTransparent from '../../assets/logo-transparent.png';

export const ReceiptModal = () => {
  const { deliveries } = useDeliveries();
  const { modalState, closeAllModals } = useModals();

  const isOpen = modalState.receipt;
  const colisId = modalState.receiptColisId;

  if (!isOpen || !colisId) return null;

  const delivery = deliveries.find((d) => d.id === colisId);
  if (!delivery) return null;

  const driver = INITIAL_DRIVERS.find((d) => d.id === delivery.assignedDriverId) || INITIAL_DRIVERS[0];
  const priceVal = `${delivery.assignedPrice || delivery.budgetSuggested || 110}.00 DH`;

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeAllModals()}>
      <div className="modal-container modal-lg" style={{ maxWidth: '720px' }}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon-badge">
              <Receipt size={18} />
            </div>
            <div>
              <h3 className="modal-title">Bordereau &amp; Facture de Livraison</h3>
              <p className="modal-subtitle">Document officiel certifié O&apos;liv Maroc</p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={closeAllModals}>
            <X size={16} />
          </button>
        </div>

        <div className="modal-body" id="receiptPrintableArea">
          <div className="receipt-sheet">
            <div className="receipt-header-row">
              <div>
                <img src={logoTransparent} alt="O'liv Maroc" style={{ height: '44px', marginBottom: '6px' }} />
                <p style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)' }}>O&apos;liv Maroc SARL • ICE: 003184920000045</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)' }}>Bd Zerktouni, Casablanca • www.oliv.ma</p>
              </div>
              <div className="receipt-official-stamp">
                <span>★ O&apos;LIV ★</span>
                <span>CERTIFIÉ</span>
                <span>LIVRÉ &amp; PAYÉ</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div>
                <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--oliv-gray-400)' }}>
                  Expéditeur
                </span>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800 }}>{delivery.clientName}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--oliv-gray-500)' }}>
                  {delivery.originCity} — {delivery.originAddress}
                </p>
              </div>

              <div>
                <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--oliv-gray-400)' }}>
                  Destinataire
                </span>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800 }}>{delivery.recipientName || 'Client Destinataire'}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--oliv-gray-500)' }}>
                  {delivery.destCity} — {delivery.destAddress}
                </p>
              </div>
            </div>

            <div className="table-responsive" style={{ margin: '1.25rem 0' }}>
              <table className="receipt-details-table" style={{ minWidth: '460px', margin: 0 }}>
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Taille / Poids</th>
                    <th>Livreur Certifié</th>
                    <th style={{ textAlign: 'right' }}>Montant</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{delivery.itemType || delivery.packageTitle}</td>
                    <td>{delivery.sizeLabel} ({delivery.weight || '3.2 kg'})</td>
                    <td>{driver.name} ({driver.vehicle})</td>
                    <td style={{ textAlign: 'right', fontWeight: 800, fontSize: '1.05rem' }}>{priceVal}</td>
                  </tr>
                </tbody>
              </table>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px dashed var(--oliv-gray-200)', marginTop: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)' }}>
                  Code OTP de confirmation : <strong style={{ fontFamily: 'monospace', color: 'var(--oliv-black)' }}>{delivery.otpCode || '4829'}</strong> • Statut : Garanti 100%
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)' }}>Total Net Réglé (Cash) :</span>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--oliv-black)' }}>{priceVal}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button type="button" className="btn btn-outline" onClick={closeAllModals}>
            Fermer
          </button>
          <button type="button" className="btn btn-black" onClick={() => window.print()}>
            <Printer size={15} /> Imprimer / Enregistrer PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
