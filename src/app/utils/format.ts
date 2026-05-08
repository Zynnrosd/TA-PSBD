// Currency formatter for Indonesian Rupiah (IDR)
export const formatIDR = (value: number): string => {
  if (isNaN(value) || value === null || value === undefined) {
    return 'Rp 0';
  }
  
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

// Parse IDR input (remove non-numeric characters)
export const parseIDRInput = (value: string): number => {
  const cleanValue = value.replace(/[^0-9]/g, '');
  return parseInt(cleanValue, 10) || 0;
};

// Format number with thousand separators (for display in inputs)
export const formatNumberWithSeparator = (value: number): string => {
  if (isNaN(value) || value === null || value === undefined) {
    return '';
  }
  return value.toLocaleString('id-ID');
};
