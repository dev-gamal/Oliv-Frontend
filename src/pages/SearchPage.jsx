import {
  Banknote,
  Boxes,
  FileCheck,
  MapPin,
  Megaphone,
  Navigation,
  PackageOpen,
  Plus,
  RotateCcw,
  Search,
  UserCheck,
} from 'lucide-react';
import { useDeliveries } from '../hooks/useDeliveries';
import { useFilters } from '../hooks/useFilters';
import { MOROCCAN_CITIES } from '../data/mockData';
import DeliveryCard from '../components/delivery/DeliveryCard';

export const SearchPage = () => {
  const { deliveries, openCreateModal } = useDeliveries();
  const {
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
  } = useFilters();

  const filteredDeliveries = deliveries.filter((deliv) => {
    if (currentFilter === 'mehdi') {
      if (deliv.clientName !== 'Mehdi Alami') return false;
    } else if (currentFilter !== 'all' && deliv.status !== currentFilter) {
      return false;
    }

    if (selectedOriginCity && (deliv.originCity || '').toLowerCase() !== selectedOriginCity.toLowerCase()) {
      return false;
    }

    if (selectedDestCity && (deliv.destCity || '').toLowerCase() !== selectedDestCity.toLowerCase()) {
      return false;
    }

    if (selectedSize && deliv.size !== selectedSize) {
      return false;
    }

    if (maxPrice && deliv.budgetSuggested > maxPrice) {
      return false;
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const tracking = (deliv.trackingNumber || '').toLowerCase();
      const origin = (deliv.originCity || '').toLowerCase();
      const dest = (deliv.destCity || '').toLowerCase();
      const item = (deliv.itemType || deliv.packageTitle || '').toLowerCase();
      const client = (deliv.clientName || '').toLowerCase();

      if (!tracking.includes(q) && !origin.includes(q) && !dest.includes(q) && !item.includes(q) && !client.includes(q)) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="view-container container" style={{ padding: '2.5rem 1.5rem 5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem' }}>
        <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, marginBottom: '8px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Megaphone size={13} /> Bourse des Annonces O&apos;liv Maroc
        </span>
        <h2 style={{ fontSize: '2.3rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--oliv-black)' }}>
          Les Annonces de Livraison
        </h2>
        <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
          Explorez toutes les annonces de colis postées au Maroc. Filtrez par ville, taille (7ajm) et budget, ou publiez votre propre annonce.
        </p>
      </div>

      <div className="controls-card" style={{ marginBottom: '2.5rem', flexDirection: 'column', alignItems: 'stretch', gap: '1.5rem' }}>
        <div style={{ position: 'relative', width: '100%' }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--oliv-gray-400)' }}
          />
          <input
            type="text"
            className="filter-search"
            style={{ paddingLeft: '3rem', fontSize: '1rem' }}
            placeholder="Rechercher par mot-clé, quartier, objet (ex: Maârif, Ordinateur, #OLIV...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={14} color="var(--oliv-black)" /> Ville de départ
            </label>
            <select className="form-select" value={selectedOriginCity} onChange={(e) => setSelectedOriginCity(e.target.value)}>
              <option value="">Toutes les villes de départ</option>
              {MOROCCAN_CITIES.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Navigation size={14} color="var(--oliv-accent-dark)" /> Ville d&apos;arrivée
            </label>
            <select className="form-select" value={selectedDestCity} onChange={(e) => setSelectedDestCity(e.target.value)}>
              <option value="">Toutes les villes d&apos;arrivée</option>
              {MOROCCAN_CITIES.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Boxes size={14} /> Taille du colis (7ajm)
            </label>
            <select className="form-select" value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
              <option value="">Tous les volumes</option>
              <option value="small">Petit (&lt; 1 kg)</option>
              <option value="medium">Moyen (1 à 5 kg)</option>
              <option value="large">Grand (5 à 15 kg)</option>
              <option value="xlarge">Volumineux (+15 kg)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Banknote size={14} /> Budget Max (DH)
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

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid var(--oliv-gray-100)', paddingTop: '1rem' }}>
          <div className="status-tabs">
            <button type="button" className={`status-tab ${currentFilter === 'all' ? 'active' : ''}`} onClick={() => setCurrentFilter('all')}>
              Toutes les annonces
            </button>
            <button type="button" className={`status-tab ${currentFilter === 'pending_offers' ? 'active' : ''}`} onClick={() => setCurrentFilter('pending_offers')}>
              Offres en attente
            </button>
            <button type="button" className={`status-tab ${currentFilter === 'in_transit' ? 'active' : ''}`} onClick={() => setCurrentFilter('in_transit')}>
              En route (GPS)
            </button>
            <button type="button" className={`status-tab ${currentFilter === 'delivered' ? 'active' : ''}`} onClick={() => setCurrentFilter('delivered')}>
              Livrés
            </button>
            <button
              type="button"
              className={`status-tab ${currentFilter === 'mehdi' ? 'active' : ''}`}
              onClick={() => setCurrentFilter('mehdi')}
              style={{ fontWeight: 700, background: '#f0fdf4', borderColor: '#86efac', color: '#166534', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
            >
              <UserCheck size={14} /> Annonces de Mehdi Alami
            </button>
          </div>

          <button type="button" className="btn btn-sm btn-outline" onClick={resetFilters}>
            <RotateCcw size={14} /> Réinitialiser les filtres
          </button>
        </div>
      </div>

      <div className="feed-header">
        <div className="feed-title-block">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileCheck size={18} color="var(--oliv-black)" /> Résultats de la Recherche{' '}
            <span className="feed-counter">
              {filteredDeliveries.length} demande{filteredDeliveries.length > 1 ? 's' : ''}
            </span>
          </h3>
        </div>

        <button type="button" className="btn btn-sm btn-black" onClick={() => openCreateModal('medium')}>
          <Plus size={14} /> Publier une nouvelle livraison
        </button>
      </div>

      {filteredDeliveries.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '4rem 1rem',
            background: 'white',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--border-color)',
          }}
        >
          <PackageOpen size={44} color="var(--oliv-gray-400)" style={{ margin: '0 auto 1rem' }} />
          <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.5rem' }}>
            Aucune livraison ne correspond à vos critères
          </h4>
          <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto 1.5rem' }}>
            Essayez de réinitialiser vos filtres ou publiez une nouvelle annonce pour trouver un transporteur.
          </p>
          <button type="button" className="btn btn-black" onClick={resetFilters}>
            <RotateCcw size={14} /> Réinitialiser les filtres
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
