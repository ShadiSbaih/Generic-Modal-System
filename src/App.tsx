import { useModal } from './hooks/useModal';
import { MODAL_TYPES } from './types/modal.types';

function App() {
  const { openModal } = useModal();

  const handleConfirmDelete = () => {
    openModal(MODAL_TYPES.CONFIRM, {
      title: 'Delete Item',
      message:
        'Are you sure you want to delete this item? This action cannot be undone.',
      onConfirm: () => console.log('Item deleted!'),
      onCancel: () => console.log('Deletion cancelled'),
    });
  };

  const handleShowAlert = () => {
    openModal(MODAL_TYPES.ALERT, {
      title: 'Success!',
      message: 'Your operation completed successfully.',
      onClose: () => console.log('Alert closed'),
    });
  };

  const handleShowForm = () => {
    openModal(MODAL_TYPES.FORM, {
      title: 'User Information',
      fields: [
        {
          name: 'name',
          label: 'Name',
          placeholder: 'Enter your name',
          required: true,
        },
        {
          name: 'email',
          label: 'Email',
          type: 'email',
          placeholder: 'Enter your email',
          required: true,
        },
        {
          name: 'phone',
          label: 'Phone',
          type: 'tel',
          placeholder: 'Enter your phone',
        },
      ],
      onSubmit: (data: Record<string, unknown>) =>
        console.log('Form submitted:', data),
    });
  };

  const handleShowCustom = () => {
    openModal(MODAL_TYPES.CUSTOM, {
      content: (
        <div className="custom-content">
          <h2>Custom Modal Content</h2>
          <p>You can put any custom React component here!</p>
          <div className="custom-gradient-box">
            <p>This is completely customizable content</p>
          </div>
        </div>
      ),
    });
  };

  return (
    <div className="demo-container">
      <div className="demo-content">
        <h1 className="demo-title">Generic Modal System</h1>
        <div className="demo-card">
          <p className="demo-description">
            Click any button below to open different types of modals using the
            same system
          </p>
          <div className="demo-button-grid">
            <button
              onClick={handleConfirmDelete}
              className="demo-button demo-button-red"
            >
              Confirm Modal
            </button>
            <button
              onClick={handleShowAlert}
              className="demo-button demo-button-green"
            >
              Alert Modal
            </button>
            <button
              onClick={handleShowForm}
              className="demo-button demo-button-blue"
            >
              Form Modal
            </button>
            <button
              onClick={handleShowCustom}
              className="demo-button demo-button-purple"
            >
              Custom Modal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
