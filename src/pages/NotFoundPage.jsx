import { NavLink } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import { useI18n } from '../i18n/i18nContextDef';

export const NotFoundPage = () => {
  const { t } = useI18n();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full bg-white border border-slate-200 rounded-3xl p-10 text-center shadow-sm">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 font-extrabold text-sm mb-4">
          {t('errors.notFoundCode')}
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-3">
          {t('errors.notFoundTitle')}
        </h1>
        <p className="text-slate-500 text-sm mb-8 leading-relaxed">
          {t('errors.notFoundDesc')}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <NavLink to="/" className="btn btn-black">
            <Home size={16} /> {t('errors.backHome')}
          </NavLink>
          <NavLink to="/annonces" className="btn btn-outline">
            <Search size={16} /> {t('nav.listings')}
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
