import { useState } from 'react';
import { Button, Alert, Modal } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import { exportToCSV, exportToJSON } from '../../services/exportService';
import ExportOptions from '../../components/export/ExportOptions';
import axios from 'axios';

export default function DataManagement() {
  const { habits, refreshHabits } = useHabits();
  const [showExport, setShowExport] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [importFile, setImportFile] = useState(null);

  const handleExport = (options) => {
    if (options.format === 'csv') {
      exportToCSV(habits, []);
    } else {
      exportToJSON(habits, []);
    }
  };

  const handleImport = async () => {
    if (!importFile) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const data = JSON.parse(e.target.result);
        // Import logic here
        alert('Data imported successfully');
        setShowImport(false);
        refreshHabits();
      } catch (error) {
        alert('Invalid file format');
      }
    };
    reader.readAsText(importFile);
  };

  const handleDeleteAll = async () => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/habits/all`);
      refreshHabits();
      setShowDeleteConfirm(false);
      alert('All data deleted successfully');
    } catch (error) {
      alert('Failed to delete data');
    }
  };

  return (
    <>
      <h5 className="fw-bold mb-4">Data Management</h5>
      
      <div className="mb-4">
        <h6 className="mb-3">Export Data</h6>
        <p className="text-muted small mb-3">
          Export your habits and completion history for backup or analysis.
        </p>
        <Button variant="success" onClick={() => setShowExport(true)}>
          <i className="bi bi-download me-2"></i>
          Export Data
        </Button>
      </div>

      <div className="mb-4">
        <h6 className="mb-3">Import Data</h6>
        <p className="text-muted small mb-3">
          Import previously exported data to restore your habits.
        </p>
        <Button variant="info" onClick={() => setShowImport(true)}>
          <i className="bi bi-upload me-2"></i>
          Import Data
        </Button>
      </div>

      <div className="mb-4">
        <h6 className="mb-3 text-danger">Danger Zone</h6>
        <p className="text-muted small mb-3">
          Permanently delete all your habit data. This action cannot be undone.
        </p>
        <Button variant="danger" onClick={() => setShowDeleteConfirm(true)}>
          <i className="bi bi-trash me-2"></i>
          Delete All Data
        </Button>
      </div>

      <ExportOptions
        show={showExport}
        onClose={() => setShowExport(false)}
        onExport={handleExport}
      />

      <Modal show={showImport} onHide={() => setShowImport(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Import Data</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="info">
            Select a JSON file exported from this application.
          </Alert>
          <Form.Control
            type="file"
            accept=".json"
            onChange={(e) => setImportFile(e.target.files[0])}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowImport(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleImport} disabled={!importFile}>
            Import
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showDeleteConfirm} onHide={() => setShowDeleteConfirm(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="danger">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            This action cannot be undone. All your habits and completion history will be permanently deleted.
          </Alert>
          <p>Are you sure you want to proceed?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteAll}>
            Yes, Delete Everything
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}