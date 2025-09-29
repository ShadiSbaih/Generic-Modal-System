import React from 'react';
import { X } from 'lucide-react';
import { useModal } from '../../hooks/useModal';
import { MODAL_TYPES } from '../../types/modal.types';
import type { ConfirmModalProps, AlertModalProps, FormModalProps, CustomModalProps } from '../../types/modal.types';
import ConfirmModal from './ConfirmModal';
import AlertModal from './AlertModal';
import FormModal from './FormModal';
import CustomModal from './CustomModal';

const ModalRenderer: React.FC = () => {
  const { isOpen, type, props, closeModal } = useModal();

  if (!isOpen) return null;

  const renderModalContent = () => {
    switch (type) {
      case MODAL_TYPES.CONFIRM:
        return <ConfirmModal {...(props as unknown as ConfirmModalProps)} />;
      case MODAL_TYPES.ALERT:
        return <AlertModal {...(props as unknown as AlertModalProps)} />;
      case MODAL_TYPES.FORM:
        return <FormModal {...(props as unknown as FormModalProps)} />;
      case MODAL_TYPES.CUSTOM:
        return <CustomModal {...(props as unknown as CustomModalProps)} />;
      default:
        return null;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-backdrop" onClick={closeModal} />
      <div className="modal-content-wrapper">
        <button onClick={closeModal} className="modal-close-btn">
          <X size={20} />
        </button>
        {renderModalContent()}
      </div>
    </div>
  );
};

export default ModalRenderer;
