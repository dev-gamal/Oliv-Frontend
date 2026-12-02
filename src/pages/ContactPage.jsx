import { useState } from 'react';
import { useApp } from '../context/AppContext';

export const ContactPage = () => {
  const { showToast } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'livraison',
    message: ''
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
      message: ''
    });
  };

  return (
    <div className="view-container container" style={{ padding: '3.5rem 1.5rem 5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3rem' }}>
        <span className="meta-chip" style={{ background: '#f4f4f5', color: '#18181b', fontWeight: 800, marginBottom: '8px' }}>
          <i className="fa-solid fa-headset"></i> Assistance & Service Client
        </span>
        <h2 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--oliv-black)' }}>
          Contactez l'Équipe O'liv Maroc
        </h2>
        <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
          Une question sur une livraison, un devis de transporteur ou une assistance urgente ? Nous sommes joignables 7j/7.
        </p>
      </div>

      <div className="contact-grid">
        {/* Left Column: Direct channels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* WhatsApp Direct */}
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 'var(--radius-xl)', padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#22c55e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                <i className="fa-brands fa-whatsapp"></i>
              </div>
              <div>
                <h4 style={{ fontWeight: 800, fontSize: '1.1rem', color: '#15803d' }}>WhatsApp Direct 7j/7</h4>
                <p style={{ fontSize: '0.8rem', color: '#166534' }}>Réponse immédiate en moins de 5 minutes</p>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#166534', lineHeight: 1.5, marginBottom: '1rem' }}>
              Échangez directement avec un conseiller O'liv pour suivre un colis en temps réel ou résoudre une question sur place.
            </p>
            <a
              href="https://wa.me/212661458923"
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-black"
              style={{ background: '#16a34a', border: 'none', fontWeight: 700, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
            >
              <i className="fa-brands fa-whatsapp"></i> Ouvrir la discussion WhatsApp
            </a>
          </div>

          {/* Phone & HQ */}
          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '1.75rem' }}>
            <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--oliv-black)' }}>
              <i className="fa-solid fa-phone" style={{ color: '#059669', marginRight: '6px' }}></i> Ligne Téléphonique Directe
            </h4>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '4px' }}>
              +212 (0) 5 22 45 89 23
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--oliv-gray-500)', marginBottom: '1.5rem' }}>
              Du Lundi au Dimanche de 08h00 à 22h00
            </p>

            <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--oliv-black)' }}>
              <i className="fa-solid fa-location-dot" style={{ color: '#dc2626', marginRight: '6px' }}></i> Siège & Hub Logistique
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--oliv-gray-600)', lineHeight: 1.5, marginBottom: '4px' }}>
              Boulevard d'Anfa, Quartier Maârif, Casablanca, Maroc
            </p>
            <p style={{ fontSize: '0.78rem', color: 'var(--oliv-gray-400)' }}>
              Hubs régionaux : Rabat Agdal, Marrakech Sidi Ghanem, Tanger TFZ.
            </p>
          </div>
        </div>

        {/* Right Column: Contact form */}
        <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 2rem', boxShadow: 'var(--shadow-soft)' }}>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.35rem' }}>
            Envoyez-nous un Message
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-500)', marginBottom: '1.5rem' }}>
            Remplissez ce formulaire et notre équipe vous recontactera immédiatement.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  Votre Nom complet <span className="req">*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="ex: Youssef El Mansouri"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Téléphone (+212) <span className="req">*</span>
                </label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+212 6 XX XX XX XX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                Adresse Email <span className="req">*</span>
              </label>
              <input
                type="email"
                className="form-input"
                placeholder="votre.email@domaine.ma"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Objet de votre demande</label>
              <select
                className="form-select"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              >
                <option value="livraison">Renseignement sur une livraison en cours</option>
                <option value="devenir_livreur">Devenir livreur partenaire O'liv</option>
                <option value="reclamation">Assistance technique ou réclamation</option>
                <option value="partenariat">Partenariat commercial / Entreprise</option>
                <option value="autre">Autre question</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Votre Message <span className="req">*</span>
              </label>
              <textarea
                className="form-textarea"
                placeholder="Détaillez votre demande ici..."
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn btn-black"
              style={{ width: '100%', fontSize: '0.95rem', padding: '0.85rem', borderRadius: '9999px' }}
            >
              <i className="fa-solid fa-paper-plane"></i> Transmettre mon message
            </button>
          </form>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ maxWidth: '850px', margin: '4rem auto 0', paddingTop: '3rem', borderTop: '1px solid var(--oliv-gray-200)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--oliv-black)' }}>Questions Fréquentes (FAQ)</h3>
          <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.88rem' }}>Les réponses directes à vos interrogations les plus courantes.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-lg)', padding: '1.25rem 1.5rem' }}>
            <h5 style={{ fontWeight: 800, fontSize: '0.98rem', marginBottom: '0.35rem', color: 'var(--oliv-black)' }}>
              <i className="fa-solid fa-circle-question" style={{ color: '#059669', marginRight: '6px' }}></i> Comment le livreur est-il payé ?
            </h5>
            <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-600)', lineHeight: 1.55 }}>
              Le paiement s'effectue à 100% en Cash en main propre directement à la porte. Le destinataire remet les espèces au transporteur dès qu'il reçoit son colis. Aucun frais n'est prélevé en ligne.
            </p>
          </div>

          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-lg)', padding: '1.25rem 1.5rem' }}>
            <h5 style={{ fontWeight: 800, fontSize: '0.98rem', marginBottom: '0.35rem', color: 'var(--oliv-black)' }}>
              <i className="fa-solid fa-circle-question" style={{ color: '#059669', marginRight: '6px' }}></i> À quoi sert le code secret OTP à 4 chiffres ?
            </h5>
            <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-600)', lineHeight: 1.55 }}>
              Le code OTP garantit que votre colis a bien été remis au véritable destinataire. Le livreur doit obligatoirement saisir ce code dans son application pour valider la livraison et débloquer son reçu officiel.
            </p>
          </div>

          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-lg)', padding: '1.25rem 1.5rem' }}>
            <h5 style={{ fontWeight: 800, fontSize: '0.98rem', marginBottom: '0.35rem', color: 'var(--oliv-black)' }}>
              <i className="fa-solid fa-circle-question" style={{ color: '#18181b', marginRight: '6px' }}></i> Comment puis-je suivre mon colis en temps réel ?
            </h5>
            <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-600)', lineHeight: 1.55 }}>
              Sur chaque annonce en cours ou dans votre espace Dashboard, cliquez sur le bouton "Suivre sur GPS". Une carte interactive s'ouvre avec la position satellite en direct du livreur, sa vitesse et le temps restant.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
