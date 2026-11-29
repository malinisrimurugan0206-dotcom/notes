import { useEffect } from 'react';
import { CheckIcon, TrashIcon, CloseIcon } from './Icons.jsx';
import '../styles/Toast.css';

/**
 * A small message that pops up in the corner and disappears after a few seconds.
 * type: "success" (green) or "danger" (red)
 */
function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer); // cancel the timer if the toast is removed early
  }, [onClose, duration]);

  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <span className="toast-icon">
        {type === 'danger' ? <TrashIcon width={18} height={18} /> : <CheckIcon width={18} height={18} />}
      </span>
      <span className="toast-message">{message}</span>
      <button type="button" className="toast-close" onClick={onClose} aria-label="Dismiss message">
        <CloseIcon width={16} height={16} />
      </button>
      <span className="toast-progress" style={{ animationDuration: `${duration}ms` }} />
    </div>
  );
}

export default Toast;
