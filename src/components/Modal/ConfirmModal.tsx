import React from 'react';
import { useModal } from '../../hooks/useModal';
import type { ConfirmModalProps } from '../../types/modal.types';

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
}) => {
  const { closeModal } = useModal();

  const handleConfirm = () => {
    onConfirm?.();
    closeModal();
  };

  const handleCancel = () => {
    onCancel?.();
    closeModal();
  };

  return (
    <div className="modal-container">
      <h2 className="modal-title">{title}</h2>
      <p className="modal-message">{message}</p>
      <div className="modal-button-group">
        <button onClick={handleCancel} className="btn btn-secondary">
          {cancelText}
        </button>
        <button onClick={handleConfirm} className="btn btn-primary">
          {confirmText}
        </button>
      </div>
    </div>
  );
};

export default ConfirmModal;
