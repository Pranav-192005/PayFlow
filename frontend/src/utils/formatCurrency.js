/**
 * formatCurrency.js
 * Utility to format numbers as currency strings.
 * Added by: Pranav
 *
 * Usage:
 *   formatCurrency(1234.5)         => "$1,234.50"
 *   formatCurrency(1234.5, 'EUR')  => "€1,234.50"
 */

/**
 * Formats a numeric value into a locale-aware currency string.
 *
 * @param {number} amount - The amount to format
 * @param {string} [currency='USD'] - ISO 4217 currency code (default: USD)
 * @param {string} [locale='en-US'] - BCP 47 locale string (default: en-US)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD', locale = 'en-US') => {
  if (amount === null || amount === undefined || isNaN(amount)) {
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
