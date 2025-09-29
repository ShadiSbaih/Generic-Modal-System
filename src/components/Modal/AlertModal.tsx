import React from 'react';
import { useModal } from '../../hooks/useModal';
import type { AlertModalProps } from '../../types/modal.types';

const AlertModal: React.FC<AlertModalProps> = ({
  title,
  message,
  onClose,
  buttonText = 'OK',
}) => {
  const { closeModal } = useModal();

  const handleClose = () => {
    onClose?.();
    closeModal();
  };

  return (
    <div className="modal-container">
      <h2 className="modal-title">{title}</h2>
      <p className="modal-message">{message}</p>
      <div className="modal-button-group">
        <button onClick={handleClose} className="btn btn-primary">
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default AlertModal;
