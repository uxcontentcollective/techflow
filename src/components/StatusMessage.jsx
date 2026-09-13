import { useTranslation } from 'react-i18next';

function StatusMessage({ status }) {
  const { t } = useTranslation('errors');

  if (status === 'loading') {
    return <p className="status-message loading">Loading your data...</p>;
  }
  if (status === 'error') {
    return <p className="status-message error">{t('network.serverError')}</p>;
  }
  if (status === 'empty') {
    return <p className="status-message empty">No results found. Try adjusting your search.</p>;
  }
  return <p className="status-message success">Your data is ready.</p>;
}

export default StatusMessage;
