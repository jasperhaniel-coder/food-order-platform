import { useEffect } from 'react';
import { Icon } from './Icons.jsx';

export function Toast({ message, onDismiss }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = window.setTimeout(onDismiss, 3600);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss]);

  if (!message) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-check"><Icon name="check" size={16} /></span>
      <span>{message}</span>
      <button className="toast-close" type="button" aria-label="Dismiss notification" onClick={onDismiss}><Icon name="close" size={16} /></button>
    </div>
  );
}
