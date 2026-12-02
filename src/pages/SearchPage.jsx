import { useApp } from '../context/AppContext';
import { MOROCCAN_CITIES } from '../data/mockData';
import DeliveryCard from '../components/delivery/DeliveryCard';

export const SearchPage = () => {
  const {
    deliveries,
    searchQuery,
    setSearchQuery,
    currentFilter,
    setCurrentFilter,
    selectedOriginCity,
    setSelectedOriginCity,
    selectedDestCity,
    setSelectedDestCity,
    selectedSize,
    setSelectedSize,
    maxPrice,
    setMaxPrice,
    resetFilters,
    openCreateModal
  } = useApp();

  const filteredDeliveries = deliveries.filter((deliv) => {
    // Filter status
    if (currentFilter === 'mehdi') {
      if (deliv.clientName !== 'Mehdi Alami') return false;
    } else if (currentFilter !== 'all' && deliv.status !== currentFilter) {
      return false;
    }

    // Filter origin city
    if (selectedOriginCity && deliv.originCity.toLowerCase() !== selectedOriginCity.toLowerCase()) {
      return false;
    }

    // Filter destination city
    if (selectedDestCity && deliv.destCity.toLowerCase() !== selectedDestCity.toLowerCase()) {
      return false;
    }

    // Filter package size
    if (selectedSize && deliv.size !== selectedSize) {
      return false;
    }

    // Filter max price
    if (maxPrice && deliv.budgetSuggested > maxPrice) {
      return false;
    }

    // Filter search text
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const tracking = (deliv.trackingNumber || '').toLowerCase();
      const origin = (deliv.originCity || '').toLowerCase();
      const dest = (deliv.destCity || '').toLowerCase();
      const item = (deliv.itemType || deliv.packageTitle || '').toLowerCase();
      const client = (deliv.clientName || '').toLowerCase();

      const match =
        tracking.includes(q) ||
        origin.includes(q) ||
        dest.includes(q) ||
        item.includes(q) ||
        client.includes(q);

      if (!match) return false;
    }

    return true;
  });

  return (
    <div className="view-container container" style={{ padding: '2.5rem 1.5rem 5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem' }}>
        <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, marginBottom: '8px' }}>
          <i className="fa-solid fa-bullhorn"></i> Bourse des Annonces O'liv Maroc
        </span>
        <h2 style={{ fontSize: '2.3rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--oliv-black)' }}>
          Les Annonces de Livraison
        </h2>
        <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
          Explorez toutes les annonces de colis postées au Maroc. Filtrez par ville, taille (7ajm) et budget, ou publiez votre propre annonce.
        </p>
      </div>

      {/* Comprehensive Filter Card */}
      <div className="controls-card" style={{ marginBottom: '2.5rem', flexDirection: 'column', alignItems: 'stretch', gap: '1.5rem' }}>
        {/* Row 1: Search Text */}
        <div style={{ position: 'relative', width: '100%' }}>
          <i
            className="fa-solid fa-magnifying-glass"
            style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--oliv-gray-400)' }}
          ></i>
          <input
            type="text"
            className="filter-search"
            style={{ paddingLeft: '3rem', fontSize: '1rem' }}
            placeholder="Rechercher par mot-clé, quartier, objet (ex: Maârif, Ordinateur, #OLIV...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Row 2: Origin, Dest, Size, Max price */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">
              <i className="fa-solid fa-location-dot" style={{ color: 'var(--oliv-black)' }}></i> Ville de départ
            </label>
            <select
              className="form-select"
              value={selectedOriginCity}
              onChange={(e) => setSelectedOriginCity(e.target.value)}
            >
              <option value="">Toutes les villes de départ</option>
              {MOROCCAN_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">
              <i className="fa-solid fa-location-arrow" style={{ color: 'var(--oliv-accent-dark)' }}></i> Ville d'arrivée
            </label>
            <select
              className="form-select"
              value={selectedDestCity}
              onChange={(e) => setSelectedDestCity(e.target.value)}
            >
              <option value="">Toutes les villes d'arrivée</option>
              {MOROCCAN_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">
              <i className="fa-solid fa-boxes-stacked"></i> Taille du colis (7ajm)
            </label>
            <select
              className="form-select"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              <option value="">Tous les volumes</option>
              <option value="small">✉️ Petit (&lt; 1 kg)</option>
              <option value="medium">📦 Moyen (1 à 5 kg)</option>
              <option value="large">🧰 Grand (5 à 15 kg)</option>
              <option value="xlarge">🛋️ Volumineux (+15 kg)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">
              <i className="fa-solid fa-money-bill-wave"></i> Budget Max (DH)
            </label>
            <input
              type="number"
              className="form-input"
              placeholder="ex: 200 DH"
              value={maxPrice || ''}
              onChange={(e) => setMaxPrice(e.target.value ? parseInt(e.target.value, 10) : null)}
            />
          </div>
        </div>

        {/* Row 3: Status Tabs & Reset */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid var(--oliv-gray-100)', paddingTop: '1rem' }}>
          <div className="status-tabs">
            <button
              type="button"
              className={`status-tab ${currentFilter === 'all' ? 'active' : ''}`}
              onClick={() => setCurrentFilter('all')}
            >
              Toutes les annonces
            </button>
            <button
              type="button"
              className={`status-tab ${currentFilter === 'pending_offers' ? 'active' : ''}`}
              onClick={() => setCurrentFilter('pending_offers')}
            >
              Offres en attente
            </button>
            <button
              type="button"
              className={`status-tab ${currentFilter === 'in_transit' ? 'active' : ''}`}
              onClick={() => setCurrentFilter('in_transit')}
            >
              En route (GPS)
            </button>
            <button
              type="button"
              className={`status-tab ${currentFilter === 'delivered' ? 'active' : ''}`}
              onClick={() => setCurrentFilter('delivered')}
            >
              Livrés
            </button>
            <button
              type="button"
              className={`status-tab ${currentFilter === 'mehdi' ? 'active' : ''}`}
              onClick={() => setCurrentFilter('mehdi')}
              style={{ fontWeight: 700, background: '#f0fdf4', borderColor: '#86efac', color: '#166534' }}
            >
              <i className="fa-solid fa-user-check"></i> Annonces de Mehdi Alami
            </button>
          </div>

          <button type="button" className="btn btn-sm btn-outline" onClick={resetFilters}>
            <i className="fa-solid fa-arrow-rotate-left"></i> Réinitialiser les filtres
          </button>
        </div>
      </div>

      {/* Results Header */}
      <div className="feed-header">
        <div className="feed-title-block">
          <h3>
            <i className="fa-solid fa-list-check" style={{ color: 'var(--oliv-black)' }}></i> Résultats de la Recherche{' '}
            <span className="feed-counter">
              {filteredDeliveries.length} demande{filteredDeliveries.length > 1 ? 's' : ''}
            </span>
          </h3>
        </div>

        <button type="button" className="btn btn-sm btn-black" onClick={() => openCreateModal('medium')}>
          <i className="fa-solid fa-plus"></i> Publier une nouvelle livraison
        </button>
      </div>

      {/* Grid */}
      {filteredDeliveries.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '4rem 1rem',
            background: 'white',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--border-color)'
          }}
        >
          <i className="fa-solid fa-box-open" style={{ fontSize: '3rem', color: 'var(--text-muted)', marginBottom: '1rem' }}></i>
          <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            Aucune livraison ne correspond à vos critères
          </h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto 1.5rem' }}>
            Essayez de réinitialiser vos filtres ou publiez une nouvelle annonce pour trouver un transporteur.
          </p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            <i className="fa-solid fa-arrow-rotate-left"></i> Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="feed-grid" id="deliveriesFeedGrid">
          {filteredDeliveries.map((deliv) => (
            <DeliveryCard key={deliv.id} delivery={deliv} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
