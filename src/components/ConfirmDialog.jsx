import Modal from './Modal.jsx';
import { AlertIcon } from './Icons.jsx';

/**
 * Asks the user to confirm a dangerous action, such as deleting a note.
 */
function ConfirmDialog({ title, message, confirmLabel = 'Confirm', onConfirm, onCancel }) {
  return (
    <Modal onClose={onCancel} labelledBy="confirm-title" size="sm">
      <div className="confirm-dialog">
        <div className="confirm-icon">
          <AlertIcon width={28} height={28} />
        </div>
        <h2 id="confirm-title">{title}</h2>
        <p>{message}</p>

        <div className="confirm-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel} autoFocus>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
