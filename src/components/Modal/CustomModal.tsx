import React from 'react';
import type { CustomModalProps } from '../../types/modal.types';

const CustomModal: React.FC<CustomModalProps> = ({ content }) => {
  return <div className="modal-container modal-container-large">{content}</div>;
};

export default CustomModal;
