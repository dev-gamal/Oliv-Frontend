import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { playNotificationChime } from '../../utils/audio';

export const NegotiationChatModal = () => {
  const {
    deliveries,
    setDeliveries,
    modalState,
    closeAllModals,
    showToast,
    currentUser
  } = useApp();

  const isOpen = modalState.chat;
  const colisId = modalState.chatColisId;
  const offerId = modalState.chatOfferId;

  const [inputText, setInputText] = useState('');
  const [counterPrice, setCounterPrice] = useState(80);
  const messagesEndRef = useRef(null);

  const delivery = deliveries.find((d) => d.id === colisId);
  const offer = delivery && delivery.offers ? delivery.offers.find((o) => o.id === offerId) : null;

  useEffect(() => {
    if (offer && offer.price) {
      setCounterPrice(Math.max(20, offer.price - 20));
    }
  }, [offer]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [delivery?.chatMessages]);

  if (!isOpen || !delivery) return null;

  const driverName = offer ? offer.driverName : 'Youssef Bennani';
  const driverAvatar = offer ? offer.driverAvatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';

  const messages = delivery.chatMessages || [
    {
      sender: 'driver',
      author: driverName,
      text: `Salam ! Je vous propose ${offer?.price || 110} DH pour acheminer votre colis vers ${delivery.destCity}. Qu'en pensez-vous ?`,
      time: '14:20'
    }
  ];

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes() < 10 ? '0' : ''}${now.getMinutes()}`;

    const newMsg = {
      sender: 'client',
      author: currentUser ? currentUser.name : 'Moi',
      text: inputText.trim(),
      time: timeStr
    };

    const updated = deliveries.map((d) => {
      if (d.id === delivery.id) {
        return {
          ...d,
          chatMessages: [...(d.chatMessages || []), newMsg]
        };
      }
      return d;
    });
    setDeliveries(updated);
    setInputText('');
    playNotificationChime('ping');

    // Simulate driver reply after 2.5s
    setTimeout(() => {
      const replies = [
        'Bien reçu ! Je suis disponible pour la prise en charge immédiate.',
        'Parfait, le colis sera manipulé avec le plus grand soin.',
        "D'accord, je vous préviens dès mon arrivée sur les lieux.",
        'Pas de problème, trajet direct sans escales.'
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      const updatedWithReply = deliveries.map((d) => {
        if (d.id === delivery.id) {
          return {
            ...d,
            chatMessages: [
              ...(d.chatMessages || []),
              { sender: 'driver', author: driverName, text: reply, time: timeStr }
            ]
          };
        }
        return d;
      });
      setDeliveries(updatedWithReply);
      playNotificationChime('ping');
    }, 2500);
  };

  const handleSendCounterOffer = () => {
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes() < 10 ? '0' : ''}${now.getMinutes()}`;

    const newMsg = {
      sender: 'client',
      author: currentUser ? currentUser.name : 'Moi',
      text: `🤝 Proposition de contre-tarif : Je vous propose ${counterPrice} DH pour cette course. Êtes-vous d'accord ?`,
      time: timeStr
    };

    const updated = deliveries.map((d) => {
      if (d.id === delivery.id) {
        return {
          ...d,
          chatMessages: [...(d.chatMessages || []), newMsg]
        };
      }
      return d;
    });
    setDeliveries(updated);
    playNotificationChime('ping');
    showToast('Contre-offre transmise !', `Votre proposition de ${counterPrice} DH a été envoyée au livreur.`, 'info');

    // Driver accepts after 3s
    setTimeout(() => {
      const updatedWithAccept = deliveries.map((d) => {
        if (d.id === delivery.id) {
          const updatedOffers = (d.offers || []).map((o) =>
            o.id === offerId ? { ...o, price: counterPrice, negotiated: true } : o
          );
          return {
            ...d,
            offers: updatedOffers,
            chatMessages: [
              ...(d.chatMessages || []),
              {
                sender: 'driver',
                author: driverName,
                text: `Salam ! D'accord khoya, ${counterPrice} DH c'est validé pour moi. J'ai mis à jour mon offre. Vous pouvez l'accepter maintenant !`,
                time: timeStr
              }
            ]
          };
        }
        return d;
      });
      setDeliveries(updatedWithAccept);
      playNotificationChime('success');
      showToast('Offre acceptée par le livreur !', `Le livreur a accepté votre contre-offre de ${counterPrice} DH !`, 'success');
    }, 3000);
  };

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeAllModals()}>
      <div className="modal-container" style={{ maxWidth: '540px' }}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <img src={driverAvatar} alt={driverName} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
            <div>
              <h3 className="modal-title">{driverName}</h3>
              <p className="modal-subtitle">
                Négociation • Colis #{delivery.trackingNumber} ({delivery.originCity} ➔ {delivery.destCity})
              </p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={closeAllModals}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="chat-drawer-container">
          <div className="chat-messages-area" style={{ maxHeight: '320px', overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {messages.map((msg, i) => {
              const isClient = msg.sender === 'client';
              return (
                <div key={i} className={`chat-bubble ${isClient ? 'client' : 'driver'}`}>
                  <div className="chat-bubble-author">{msg.author}</div>
                  <div>{msg.text}</div>
                  <div className="chat-bubble-time">{msg.time}</div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-toolbar">
            <div className="counter-proposal-input-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f4f4f5', padding: '6px 12px', borderRadius: 'var(--radius-pill)', border: '1px solid #e4e4e7' }}>
              <i className="fa-solid fa-hand-holding-dollar" style={{ color: '#18181b' }}></i>
              <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>Contre-offre :</span>
              <input
                type="number"
                value={counterPrice}
                onChange={(e) => setCounterPrice(parseInt(e.target.value, 10) || 20)}
                style={{ width: '70px', border: 'none', background: 'transparent', fontWeight: 800, fontSize: '0.9rem', outline: 'none' }}
              />
              <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>DH</span>
              <button
                type="button"
                className="btn btn-sm btn-black"
                style={{ padding: '3px 10px', fontSize: '0.72rem', marginLeft: 'auto' }}
                onClick={handleSendCounterOffer}
              >
                Proposer ce tarif
              </button>
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px', marginBottom: '8px' }}>
              <button type="button" className="canned-msg-btn" onClick={() => setCounterPrice((p) => Math.max(20, p - 20))}>-20 DH</button>
              <button type="button" className="canned-msg-btn" onClick={() => setCounterPrice((p) => Math.max(20, p - 10))}>-10 DH</button>
              <button type="button" className="canned-msg-btn" onClick={() => setCounterPrice((p) => p + 10)}>+10 DH</button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                className="form-input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Écrire un message au livreur..."
              />
              <button type="button" className="btn btn-black" onClick={handleSendMessage}>
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NegotiationChatModal;
