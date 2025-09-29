import { createContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import ModalRenderer from '../components/Modal/ModalRenderer';
import type {
  ModalState,
  ModalAction,
  ModalContextType,
  ModalType,
} from '../types/modal.types';

export const ModalContext = createContext<ModalContextType | undefined>(undefined);

const initialState: ModalState = {
  isOpen: false,
  type: null,
  props: {},
};

const modalReducer = (state: ModalState, action: ModalAction): ModalState => {
  switch (action.type) {
    case 'OPEN_MODAL':
      return {
        isOpen: true,
        type: action.modalType,
        props: action.props || {},
      };
    case 'CLOSE_MODAL':
      return initialState;
    default:
      return state;
  }
};

interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider = ({ children }: ModalProviderProps) => {
  const [state, dispatch] = useReducer(modalReducer, initialState);

  // Handle body scroll lock when modal is open
  useEffect(() => {
    if (state.isOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [state.isOpen]);

  const openModal = (
    modalType: ModalType,
    props: Record<string, unknown> = {}
  ) => {
    dispatch({ type: 'OPEN_MODAL', modalType, props });
  };

  const closeModal = () => {
    dispatch({ type: 'CLOSE_MODAL' });
  };

  return (
    <ModalContext.Provider value={{ ...state, openModal, closeModal }}>
      {children}
      <ModalRenderer />
    </ModalContext.Provider>
  );
};
