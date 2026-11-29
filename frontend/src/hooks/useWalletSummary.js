import { useState, useEffect, useCallback } from 'react';
import HttpService from '../services/HttpService';

/**
 * useWalletSummary
 * Custom React hook to fetch wallet summary data (balance + transaction count).
 * Calls the new GET /api/v1/wallets/:id/summary endpoint.
 *
 * Added by: Pranav
 *
 * @param {number|null} walletId - The wallet ID to fetch summary for
 * @returns {{ summary, loading, error, refetch }}
 *
 * Usage:
 *   const { summary, loading, error, refetch } = useWalletSummary(walletId);
 */
const useWalletSummary = (walletId) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSummary = useCallback(async () => {
    if (!walletId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await HttpService.get(`/api/v1/wallets/${walletId}/summary`);
      setSummary(response.data);
    } catch (err) {
      const message =
        err?.response?.data?.message || 'Failed to fetch wallet summary.';
      setError(message);
      console.error('[useWalletSummary] Error:', message);
    } finally {
      setLoading(false);
    }
  }, [walletId]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  return { summary, loading, error, refetch: fetchSummary };
};

export default useWalletSummary;
