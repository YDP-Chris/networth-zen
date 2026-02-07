import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  // Get value from localStorage or use initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Update localStorage when state changes
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

export function useNetWorthData() {
  const [assets, setAssets] = useLocalStorage('networth_assets', []);
  const [liabilities, setLiabilities] = useLocalStorage('networth_liabilities', []);
  const [history, setHistory] = useLocalStorage('networth_history', []);

  const addAsset = (asset) => {
    const newAsset = {
      id: Date.now().toString(),
      ...asset,
      value: parseFloat(asset.value) || 0,
      createdAt: new Date().toISOString()
    };
    setAssets(prev => [...prev, newAsset]);
  };

  const updateAsset = (id, updates) => {
    setAssets(prev =>
      prev.map(asset =>
        asset.id === id
          ? { ...asset, ...updates, value: parseFloat(updates.value) || 0 }
          : asset
      )
    );
  };

  const deleteAsset = (id) => {
    setAssets(prev => prev.filter(asset => asset.id !== id));
  };

  const addLiability = (liability) => {
    const newLiability = {
      id: Date.now().toString(),
      ...liability,
      value: parseFloat(liability.value) || 0,
      createdAt: new Date().toISOString()
    };
    setLiabilities(prev => [...prev, newLiability]);
  };

  const updateLiability = (id, updates) => {
    setLiabilities(prev =>
      prev.map(liability =>
        liability.id === id
          ? { ...liability, ...updates, value: parseFloat(updates.value) || 0 }
          : liability
      )
    );
  };

  const deleteLiability = (id) => {
    setLiabilities(prev => prev.filter(liability => liability.id !== id));
  };

  const totalAssets = assets.reduce((sum, asset) => sum + asset.value, 0);
  const totalLiabilities = liabilities.reduce((sum, liability) => sum + liability.value, 0);
  const netWorth = totalAssets - totalLiabilities;

  // Save snapshot to history when net worth changes significantly
  useEffect(() => {
    const lastSnapshot = history[history.length - 1];
    const shouldSaveSnapshot = !lastSnapshot ||
      Math.abs(netWorth - lastSnapshot.netWorth) > Math.abs(lastSnapshot.netWorth * 0.01) || // 1% change
      Date.now() - new Date(lastSnapshot.date).getTime() > 7 * 24 * 60 * 60 * 1000; // 1 week

    if (shouldSaveSnapshot && (assets.length > 0 || liabilities.length > 0)) {
      setHistory(prev => {
        const newSnapshot = {
          date: new Date().toISOString(),
          netWorth,
          totalAssets,
          totalLiabilities
        };
        return [...prev.slice(-50), newSnapshot]; // Keep last 50 snapshots
      });
    }
  }, [netWorth, totalAssets, totalLiabilities, assets.length, liabilities.length, history, setHistory]);

  const clearAllData = () => {
    setAssets([]);
    setLiabilities([]);
    setHistory([]);
  };

  const exportData = () => {
    return {
      assets,
      liabilities,
      history,
      exportDate: new Date().toISOString()
    };
  };

  const importData = (data) => {
    try {
      if (data.assets) setAssets(data.assets);
      if (data.liabilities) setLiabilities(data.liabilities);
      if (data.history) setHistory(data.history);
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  };

  return {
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
  };
}