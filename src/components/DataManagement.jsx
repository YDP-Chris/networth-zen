import React, { useRef } from 'react';

export default function DataManagement({ onImport, onExport, onClearAll }) {
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const data = onExport();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `networth-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImport = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result);
        if (onImport(data)) {
          alert('Data imported successfully!');
        } else {
          alert('Error importing data. Please check the file format.');
        }
      } catch (error) {
        alert('Error reading file. Please check the file format.');
      }
    };
    reader.readAsText(file);
    event.target.value = ''; // Reset file input
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      onClearAll();
    }
  };

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h3>

      <div className="space-y-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">🔒 Your Privacy</h4>
          <p className="text-sm text-blue-800">
            All your data stays on your device. No accounts, no servers, no tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={handleExport}
            className="btn-secondary w-full"
          >
            📥 Export Data
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary w-full"
          >
            📤 Import Data
          </button>

          <button
            onClick={handleClearAll}
            className="btn-danger w-full"
          >
            🗑️ Clear All
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleImport}
          className="hidden"
        />

        <div className="text-xs text-gray-500 space-y-1">
          <p>• Export creates a backup file you can save anywhere</p>
          <p>• Import restores data from a backup file</p>
          <p>• Clear All removes everything (use export first!)</p>
        </div>
      </div>
    </div>
  );
}