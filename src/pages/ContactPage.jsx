import { useState } from 'react';
import { Headphones, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useToastActions } from '../hooks/useUI';

export const ContactPage = () => {
  const { showToast } = useToastActions();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'livraison',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(
      'Message Transmis !',
      `Merci ${formData.name}. Un conseiller O'liv Maroc prendra contact avec vous dans les 15 minutes.`,
      'success'
    );
    setFormData({
      name: '',
      phone: '',
      email: '',
      subject: 'livraison',
      message: '',
    });
  };

  return (
    <div className="view-container container" style={{ padding: '3.5rem 1.5rem 5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3rem' }}>
        <span className="meta-chip" style={{ background: '#f4f4f5', color: '#18181b', fontWeight: 800, marginBottom: '8px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Headphones size={13} /> Assistance &amp; Service Client
        </span>
        <h2 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--oliv-black)' }}>
          Contactez l&apos;Équipe O&apos;liv Maroc
        </h2>
        <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
          Une question sur une livraison, un devis de transporteur ou une assistance urgente ? Nous sommes joignables 7j/7.
        </p>
      </div>

      <div className="contact-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 'var(--radius-xl)', padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#22c55e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MessageCircle size={24} />
              </div>
              <div>
                <h4 style={{ fontWeight: 800, fontSize: '1.1rem', color: '#15803d' }}>WhatsApp Direct 7j/7</h4>
                <p style={{ fontSize: '0.8rem', color: '#166534' }}>Réponse immédiate en moins de 5 minutes</p>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#166534', lineHeight: 1.5, marginBottom: '1rem' }}>
              Échangez directement avec un conseiller O&apos;liv pour suivre un colis en temps réel ou résoudre une question sur place.
            </p>
            <a
              href="https://wa.me/212661458923"
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-black"
              style={{ background: '#16a34a', border: 'none', fontWeight: 700, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
            >
              <MessageCircle size={15} /> Ouvrir la discussion WhatsApp
            </a>
          </div>

          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '1.75rem' }}>
            <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--oliv-black)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Phone size={16} color="#059669" /> Ligne Téléphonique Directe
            </h4>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '4px' }}>
              +212 (0) 5 22 45 89 23
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--oliv-gray-500)', marginBottom: '1.5rem' }}>
              Du Lundi au Dimanche de 08h00 à 22h00
            </p>

            <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--oliv-black)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={16} color="#dc2626" /> Siège &amp; Hub Logistique
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--oliv-gray-600)', lineHeight: 1.5, marginBottom: '4px' }}>
              Boulevard d&apos;Anfa, Quartier Maârif, Casablanca, Maroc
            </p>
            <p style={{ fontSize: '0.78rem', color: 'var(--oliv-gray-400)' }}>
              Hubs régionaux : Rabat Agdal, Marrakech Sidi Ghanem, Tanger TFZ.
            </p>
          </div>
        </div>

        <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 2rem', boxShadow: 'var(--shadow-soft)' }}>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.35rem' }}>
            Envoyez-nous un Message
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-500)', marginBottom: '1.5rem' }}>
            Notre équipe support vous répond sous 15 minutes.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nom complet <span className="req">*</span></label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Téléphone <span className="req">*</span></label>
                <input
                  type="tel"
                  className="form-input"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Sujet</label>
                <select
                  className="form-select"
                  value={formData.subject}
                  onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                >
                  <option value="livraison">Suivi de livraison</option>
                  <option value="partenariat">Devenir Marchand Pro</option>
                  <option value="livreur">Inscription Livreur / KYC</option>
                  <option value="autre">Autre demande</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Message <span className="req">*</span></label>
              <textarea
                className="form-textarea"
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                required
              />
            </div>

            <button type="submit" className="btn btn-black" style={{ width: '100%' }}>
              <Send size={15} /> Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
