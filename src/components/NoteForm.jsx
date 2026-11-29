import { useState } from 'react';
import Modal from './Modal.jsx';
import { CloseIcon, CheckIcon } from './Icons.jsx';
import '../styles/NoteForm.css';

// Limits used by the validation rules
const TITLE_MIN = 3;
const TITLE_MAX = 80;
const DESC_MIN = 5;
const DESC_MAX = 1000;

// Card colours the user can pick from
export const NOTE_COLORS = ['indigo', 'emerald', 'amber', 'rose', 'sky'];

// Returns an object of error messages. Empty object = form is valid.
function validate({ title, description }) {
  const errors = {};
  const cleanTitle = title.trim();
  const cleanDesc = description.trim();

  if (!cleanTitle) {
    errors.title = 'Title is required.';
  } else if (cleanTitle.length < TITLE_MIN) {
    errors.title = `Title must be at least ${TITLE_MIN} characters.`;
  } else if (cleanTitle.length > TITLE_MAX) {
    errors.title = `Title must be ${TITLE_MAX} characters or fewer.`;
  }

  if (!cleanDesc) {
    errors.description = 'Description is required.';
  } else if (cleanDesc.length < DESC_MIN) {
    errors.description = `Description must be at least ${DESC_MIN} characters.`;
  } else if (cleanDesc.length > DESC_MAX) {
    errors.description = `Description must be ${DESC_MAX} characters or fewer.`;
  }

  return errors;
}

/**
 * Popup form for creating AND editing notes.
 * If "initialNote" is given, the form starts filled in (edit mode).
 */
function NoteForm({ initialNote, onSave, onClose }) {
  const isEditing = Boolean(initialNote);

  const [values, setValues] = useState({
    title: initialNote?.title ?? '',
    description: initialNote?.description ?? '',
    color: initialNote?.color ?? NOTE_COLORS[0],
  });
  const [touched, setTouched] = useState({ title: false, description: false });
  const [submitted, setSubmitted] = useState(false);

  const errors = validate(values);

  // Only show an error after the user has interacted with the field or tried to submit
  const showError = (field) => (touched[field] || submitted) && errors[field];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleBlur = (event) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    if (Object.keys(errors).length > 0) return;

    onSave({
      title: values.title.trim(),
      description: values.description.trim(),
      color: values.color,
    });
  };

  return (
    <Modal onClose={onClose} labelledBy="note-form-title">
      <form className="note-form" onSubmit={handleSubmit} noValidate>
        <div className="modal-header">
          <h2 id="note-form-title">{isEditing ? 'Edit note' : 'Create a new note'}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <CloseIcon />
          </button>
        </div>

        <div className="form-body">
          {/* Title */}
          <div className={showError('title') ? 'field has-error' : 'field'}>
            <div className="field-label-row">
              <label htmlFor="title">Title</label>
              <span className="char-count">
                {values.title.trim().length}/{TITLE_MAX}
              </span>
            </div>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Weekly team meeting"
              value={values.title}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={TITLE_MAX + 20}
              autoFocus
              aria-invalid={Boolean(showError('title'))}
              aria-describedby="title-error"
            />
            {showError('title') && (
              <p className="error-text" id="title-error">
                {errors.title}
              </p>
            )}
          </div>

          {/* Description */}
          <div className={showError('description') ? 'field has-error' : 'field'}>
            <div className="field-label-row">
              <label htmlFor="description">Description</label>
              <span className="char-count">
                {values.description.trim().length}/{DESC_MAX}
              </span>
            </div>
            <textarea
              id="description"
              name="description"
              rows="6"
              placeholder="Write your note here..."
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(showError('description'))}
              aria-describedby="description-error"
            />
            {showError('description') && (
              <p className="error-text" id="description-error">
                {errors.description}
              </p>
            )}
          </div>

          {/* Colour picker */}
          <fieldset className="field color-field">
            <legend>Card colour</legend>
            <div className="color-options">
              {NOTE_COLORS.map((color) => (
                <label key={color} className={`color-swatch swatch-${color}`} title={color}>
                  <input
                    type="radio"
                    name="color"
                    value={color}
                    checked={values.color === color}
                    onChange={handleChange}
                  />
                  <span className="swatch-dot">
                    {values.color === color && <CheckIcon width={14} height={14} />}
                  </span>
                  <span className="sr-only">{color}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {isEditing ? (
            <p className="form-hint">The original creation date is kept. The note will be marked as edited.</p>
          ) : (
            <p className="form-hint">The date and time will be added automatically.</p>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Save changes' : 'Add note'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default NoteForm;
