import React, { useState } from 'react';
import { useNetWorthData } from './hooks/useLocalStorage';
import Dashboard from './components/Dashboard';
import ItemList from './components/ItemList';
import AddItemModal from './components/AddItemModal';
import DataManagement from './components/DataManagement';

export default function App() {
  const {
    assets,
    liabilities,
    history,
    totalAssets,
    totalLiabilities,
    netWorth,
    addAsset,
    updateAsset,
    deleteAsset,
    addLiability,
    updateLiability,
    deleteLiability,
    clearAllData,
    exportData,
    importData
  } = useNetWorthData();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('asset');

  const handleAddAsset = () => {
    setModalType('asset');
    setIsModalOpen(true);
  };

  const handleAddLiability = () => {
    setModalType('liability');
    setIsModalOpen(true);
  };

  const handleAddItem = (item) => {
    if (modalType === 'asset') {
      addAsset(item);
    } else {
      addLiability(item);
    }
  };

  const hasData = assets.length > 0 || liabilities.length > 0;

  if (!hasData) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">NZ</span>
                </div>
                <h1 className="text-xl font-semibold text-gray-900">NetWorth Zen</h1>
              </div>
              <div className="text-sm text-gray-600">Privacy-First Tracking</div>
            </div>
          </div>
        </header>

        {/* Welcome Screen */}
        <main className="max-w-2xl mx-auto px-4 py-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">💎</span>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Track Your Net Worth Privately
            </h2>

            <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto">
              No bank linking, no accounts, no data sharing. Your financial data stays on your device.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <button
                onClick={handleAddAsset}
                className="btn-primary py-4 text-lg"
              >
                <span className="block text-2xl mb-1">💰</span>
                Add Your First Asset
              </button>

              <button
                onClick={handleAddLiability}
                className="btn-secondary py-4 text-lg"
              >
                <span className="block text-2xl mb-1">💳</span>
                Add a Liability
              </button>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl text-left max-w-lg mx-auto">
              <h3 className="font-semibold text-blue-900 mb-3">How it works:</h3>
              <ul className="text-blue-800 space-y-2 text-sm">
                <li>✓ Add your assets (savings, investments, property)</li>
                <li>✓ Add your liabilities (mortgages, loans, credit cards)</li>
                <li>✓ See your net worth calculated automatically</li>
                <li>✓ Track progress over time with simple charts</li>
                <li>✓ Everything stays private on your device</li>
              </ul>
            </div>
          </div>
        </main>

        <AddItemModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          type={modalType}
          onAdd={handleAddItem}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">NZ</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">NetWorth Zen</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleAddAsset}
                className="btn-primary text-sm"
              >
                + Asset
              </button>
              <button
                onClick={handleAddLiability}
                className="btn-secondary text-sm"
              >
                + Liability
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: '📊' },
              { id: 'assets', label: 'Assets', icon: '💎' },
              { id: 'liabilities', label: 'Liabilities', icon: '💳' },
              { id: 'data', label: 'Data', icon: '⚙️' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <Dashboard
            totalAssets={totalAssets}
            totalLiabilities={totalLiabilities}
            netWorth={netWorth}
            history={history}
          />
        )}

        {activeTab === 'assets' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Assets</h2>
              <button onClick={handleAddAsset} className="btn-primary">
                Add Asset
              </button>
            </div>
            <ItemList
              items={assets}
              type="asset"
              onUpdate={updateAsset}
              onDelete={deleteAsset}
            />
          </div>
        )}

        {activeTab === 'liabilities' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Liabilities</h2>
              <button onClick={handleAddLiability} className="btn-primary">
                Add Liability
              </button>
            </div>
            <ItemList
              items={liabilities}
              type="liability"
              onUpdate={updateLiability}
              onDelete={deleteLiability}
            />
          </div>
        )}

        {activeTab === 'data' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Data Management</h2>
            </div>
            <DataManagement
              onExport={exportData}
              onImport={importData}
              onClearAll={clearAllData}
            />
          </div>
        )}
      </main>

      <AddItemModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        type={modalType}
        onAdd={handleAddItem}
      />
    </div>
  );
}