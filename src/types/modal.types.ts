export const MODAL_TYPES = {
  CONFIRM: 'CONFIRM',
  ALERT: 'ALERT',
  FORM: 'FORM',
  CUSTOM: 'CUSTOM'
} as const;

export type ModalType = typeof MODAL_TYPES[keyof typeof MODAL_TYPES];

export interface ModalState {
  isOpen: boolean;
  type: ModalType | null;
  props: Record<string, unknown>;
}

export type ModalAction =
  | { type: 'OPEN_MODAL'; modalType: ModalType; props?: Record<string, unknown> }
  | { type: 'CLOSE_MODAL' };

export interface ModalContextType extends ModalState {
  openModal: (modalType: ModalType, props?: Record<string, unknown>) => void;
  closeModal: () => void;
}

export interface ConfirmModalProps {
  title: string;
  message: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
}

export interface AlertModalProps {
  title: string;
  message: string;
  onClose?: () => void;
  buttonText?: string;
}

export interface FormField {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}

export interface FormModalProps {
  title: string;
  fields: FormField[];
  onSubmit?: (data: Record<string, unknown>) => void;
}

export interface CustomModalProps {
  content: React.ReactNode;
}
