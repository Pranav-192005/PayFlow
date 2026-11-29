/**
 * formatCurrency.js
 * Utility to format numbers as Indian Rupee (INR) currency strings.
 * Added by: Pranav
 *
 * Usage:
 *   formatCurrency(123456.5)         => "₹1,23,456.50"
 *   formatCurrency(1234.5, 'USD', 'en-US') => "$1,234.50"
 */

/**
 * Formats a numeric value into a locale-aware currency string (defaults to INR / en-IN).
 *
 * @param {number} amount - The amount to format
 * @param {string} [currency='INR'] - ISO 4217 currency code (default: INR)
 * @param {string} [locale='en-IN'] - BCP 47 locale string (default: en-IN)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'INR', locale = 'en-IN') => {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return '-';
  }
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Strips currency symbols and returns a plain number string.
 *
 * @param {string} formattedValue - A previously formatted currency string
 * @returns {string} Numeric string without formatting
 */
export const stripCurrencyFormat = (formattedValue) => {
  if (!formattedValue) return '';
  return formattedValue.replace(/[^0-9.-]+/g, '');
};

/**
 * Returns 'positive', 'negative', or 'zero' based on amount sign.
 * Useful for conditional styling (green/red balance indicators).
 *
 * @param {number} amount
 * @returns {'positive'|'negative'|'zero'}
 */
export const getAmountSign = (amount) => {
  if (amount > 0) return 'positive';
  if (amount < 0) return 'negative';
  return 'zero';
};
