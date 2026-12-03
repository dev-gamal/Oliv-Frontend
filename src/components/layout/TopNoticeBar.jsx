import { useI18n } from '../../i18n/i18nContextDef';

export const TopNoticeBar = () => {
  const { t } = useI18n();
  return (
    <div className="top-notice-bar">
      <span>{t('brand')}</span> — {t('topNotice')}
    </div>
  );
};

export default TopNoticeBar;
