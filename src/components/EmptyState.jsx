import emptyImage from '../assets/empty-notes.svg';
import '../styles/EmptyState.css';

/**
 * Friendly message shown when there is nothing to display.
 * "action" is optional: { label, onClick }
 */
function EmptyState({ title, message, action, image = emptyImage }) {
  return (
    <div className="empty-state">
      <img src={image} alt="" width="220" height="165" />
      <h3>{title}</h3>
      <p>{message}</p>
      {action && (
        <button type="button" className="btn btn-primary" onClick={action.onClick}>
          {action.icon}
          {action.label}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
