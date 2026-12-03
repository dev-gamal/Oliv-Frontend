import { useI18n } from '../../i18n/i18nContextDef';

export const FullPageSpinner = ({ label }) => {
  const { t } = useI18n();
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 p-8 text-slate-600">
      <div
        className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-emerald-600 animate-spin"
        role="status"
        aria-label={label || t('common.loading')}
      />
      <p className="text-sm font-semibold">{label || t('common.loading')}</p>
    </div>
  );
};

export default FullPageSpinner;
