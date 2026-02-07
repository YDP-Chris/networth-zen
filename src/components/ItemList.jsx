import React, { useState } from 'react';
import { formatCurrency, getAssetIcon, getLiabilityIcon } from '../utils/formatting';

export default function ItemList({ items, type, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditValue(item.value.toString());
  };

  const saveEdit = (id) => {
    const numValue = parseFloat(editValue);
    if (!isNaN(numValue) && numValue >= 0) {
      onUpdate(id, { value: numValue });
    }
    setEditingId(null);
    setEditValue('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      saveEdit(id);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  const getIcon = (item) => {
    return type === 'asset' ? getAssetIcon(item.category) : getLiabilityIcon(item.category);
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <div className="text-4xl mb-2">
          {type === 'asset' ? '💎' : '💳'}
        </div>
        <p>No {type === 'asset' ? 'assets' : 'liabilities'} yet</p>
        <p className="text-sm">Add your first {type} to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{getIcon(item)}</span>
              <div>
                <h3 className="font-medium text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-500 capitalize">
                  {item.category.replace('_', ' ')}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {editingId === item.id ? (
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                      $
                    </span>
                    <input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => handleKeyPress(e, item.id)}
                      onBlur={() => saveEdit(item.id)}
                      className="w-32 px-6 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent"
                      min="0"
                      step="0.01"
                      autoFocus
                    />
                  </div>
                  <button
                    onClick={() => saveEdit(item.id)}
                    className="text-primary hover:text-primary/80"
                    aria-label="Save"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="text-gray-400 hover:text-gray-600"
                    aria-label="Cancel"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => startEditing(item)}
                    className="text-lg font-semibold text-gray-900 hover:text-primary cursor-pointer"
                    title="Click to edit"
                  >
                    {formatCurrency(item.value)}
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="text-gray-400 hover:text-danger"
                    aria-label="Delete"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}