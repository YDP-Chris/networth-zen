import React, { useState } from 'react';

const ASSET_CATEGORIES = [
  { value: 'cash', label: 'Cash', icon: '💰' },
  { value: 'checking', label: 'Checking Account', icon: '🏦' },
  { value: 'savings', label: 'Savings Account', icon: '💎' },
  { value: 'investment', label: 'Investment Account', icon: '📈' },
  { value: 'retirement', label: 'Retirement Account', icon: '🏛️' },
  { value: 'real_estate', label: 'Real Estate', icon: '🏠' },
  { value: 'vehicle', label: 'Vehicle', icon: '🚗' },
  { value: 'other', label: 'Other Asset', icon: '📁' }
];

const LIABILITY_CATEGORIES = [
  { value: 'mortgage', label: 'Mortgage', icon: '🏠' },
  { value: 'car_loan', label: 'Car Loan', icon: '🚗' },
  { value: 'credit_card', label: 'Credit Card', icon: '💳' },
  { value: 'student_loan', label: 'Student Loan', icon: '🎓' },
  { value: 'personal_loan', label: 'Personal Loan', icon: '💼' },
  { value: 'other', label: 'Other Debt', icon: '📄' }
];

export default function AddItemModal({ isOpen, onClose, type, onAdd }) {
  const [formData, setFormData] = useState({
    name: '',
    value: '',
    category: type === 'asset' ? 'savings' : 'credit_card'
  });

  const categories = type === 'asset' ? ASSET_CATEGORIES : LIABILITY_CATEGORIES;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.value) return;

    onAdd({
      name: formData.name.trim(),
      value: parseFloat(formData.value),
      category: formData.category
    });

    setFormData({
      name: '',
      value: '',
      category: type === 'asset' ? 'savings' : 'credit_card'
    });
    onClose();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Add {type === 'asset' ? 'Asset' : 'Liability'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="input"
                required
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.icon} {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={`e.g., ${type === 'asset' ? 'Emergency Fund' : 'Chase Credit Card'}`}
                className="input"
                required
              />
            </div>

            <div>
              <label htmlFor="value" className="block text-sm font-medium text-gray-700 mb-1">
                Current Value
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  $
                </span>
                <input
                  type="number"
                  id="value"
                  name="value"
                  value={formData.value}
                  onChange={handleInputChange}
                  placeholder="0"
                  min="0"
                  step="0.01"
                  className="input pl-7"
                  required
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="btn-primary flex-1"
                disabled={!formData.name.trim() || !formData.value}
              >
                Add {type === 'asset' ? 'Asset' : 'Liability'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary px-6"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}