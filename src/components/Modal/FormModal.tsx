import React, { useState } from 'react';
import { useModal } from '../../hooks/useModal';
import type { FormModalProps } from '../../types/modal.types';

const FormModal: React.FC<FormModalProps> = ({ title, fields, onSubmit }) => {
  const { closeModal } = useModal();
  const [formData, setFormData] = useState<Record<string, unknown>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
    closeModal();
  };

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal-container">
      <h2 className="modal-title">{title}</h2>
      <form onSubmit={handleSubmit}>
        {fields.map((field) => (
          <div key={field.name} className="form-group">
            <label className="form-label">{field.label}</label>
            <input
              type={field.type || 'text'}
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              onChange={(e) => handleChange(field.name, e.target.value)}
              className="form-input"
            />
          </div>
        ))}
        <div className="form-button-group">
          <button
            type="button"
            onClick={closeModal}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormModal;
