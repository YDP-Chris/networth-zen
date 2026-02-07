import React from 'react';
import { formatCurrency, formatPercent, calculatePercentageChange } from '../utils/formatting';
import NetWorthChart from './NetWorthChart';

export default function Dashboard({ totalAssets, totalLiabilities, netWorth, history }) {
  const previousNetWorth = history.length > 1 ? history[history.length - 2]?.netWorth : 0;
  const percentageChange = calculatePercentageChange(netWorth, previousNetWorth);
  const isPositive = netWorth >= 0;
  const isIncreasing = percentageChange > 0;

  return (
    <div className="space-y-6">
      {/* Net Worth Hero */}
      <div className="card p-6 text-center">
        <h1 className="text-lg font-medium text-gray-600 mb-2">Your Net Worth</h1>
        <div className={`text-4xl font-bold mb-2 ${isPositive ? 'text-primary' : 'text-danger'}`}>
          {formatCurrency(netWorth)}
        </div>

        {history.length > 1 && (
          <div className="flex items-center justify-center space-x-2">
            <span className={`text-sm font-medium ${isIncreasing ? 'text-primary' : 'text-danger'}`}>
              {isIncreasing ? '↗' : '↘'} {formatPercent(Math.abs(percentageChange))}
            </span>
            <span className="text-sm text-gray-500">from last update</span>
          </div>
        )}
      </div>

      {/* Assets vs Liabilities Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Total Assets</h3>
              <p className="text-2xl font-bold text-primary">{formatCurrency(totalAssets)}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-2xl">💎</span>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Total Liabilities</h3>
              <p className="text-2xl font-bold text-danger">{formatCurrency(totalLiabilities)}</p>
            </div>
            <div className="w-12 h-12 bg-danger/10 rounded-full flex items-center justify-center">
              <span className="text-2xl">💳</span>
            </div>
          </div>
        </div>
      </div>

      {/* Net Worth Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Net Worth Trend</h3>
        <NetWorthChart history={history} />
      </div>

      {/* Progress Visualization */}
      {totalAssets > 0 && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Breakdown</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Assets</span>
                <span>{formatCurrency(totalAssets)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-primary h-3 rounded-full"
                  style={{ width: '100%' }}
                ></div>
              </div>
            </div>

            {totalLiabilities > 0 && (
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Liabilities</span>
                  <span>{formatCurrency(totalLiabilities)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-danger h-3 rounded-full"
                    style={{ width: `${(totalLiabilities / totalAssets) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-gray-200">
              <div className="flex justify-between text-sm font-medium">
                <span>Net Worth</span>
                <span className={isPositive ? 'text-primary' : 'text-danger'}>
                  {formatCurrency(netWorth)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}