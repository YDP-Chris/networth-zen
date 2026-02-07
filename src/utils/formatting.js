export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatPercent = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value / 100);
};

export const formatDate = (dateString) => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateString));
};

export const calculatePercentageChange = (current, previous) => {
  if (!previous || previous === 0) return 0;
  return ((current - previous) / Math.abs(previous)) * 100;
};

export const getAssetIcon = (category) => {
  const icons = {
    cash: '💰',
    checking: '🏦',
    savings: '💎',
    investment: '📈',
    retirement: '🏛️',
    real_estate: '🏠',
    vehicle: '🚗',
    other: '📁'
  };
  return icons[category] || icons.other;
};

export const getLiabilityIcon = (category) => {
  const icons = {
    mortgage: '🏠',
    car_loan: '🚗',
    credit_card: '💳',
    student_loan: '🎓',
    personal_loan: '💼',
    other: '📄'
  };
  return icons[category] || icons.other;
};