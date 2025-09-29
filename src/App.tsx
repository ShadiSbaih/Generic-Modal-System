import { useModalActions } from './hooks/useModalActions';
function App() {
  const { handleConfirmDelete, handleShowAlert, handleShowForm, handleShowCustom } = useModalActions();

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
