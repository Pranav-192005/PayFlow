import { useState, useEffect, useCallback } from 'react';
import HttpService from '../services/HttpService';

/**
 * useTransactionStats
 * Custom React hook to fetch aggregated transaction statistics for a user.
 * Calls the new GET /api/v1/transactions/stats/users/:userId endpoint.
 *
 * Added by: Pranav
 *
 * @param {number|null} userId - The user ID to fetch stats for
 * @returns {{ stats, loading, error, refetch }}
 *
 * Usage:
 *   const { stats, loading, error } = useTransactionStats(userId);
 *   // stats = { totalTransactions, totalAmountSent, totalAmountReceived, netBalance }
 */
const useTransactionStats = (userId) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    if (!userId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await HttpService.get(`/api/v1/transactions/stats/users/${userId}`);
      setStats(response.data);
    } catch (err) {
      const message =
        err?.response?.data?.message || 'Failed to fetch transaction stats.';
      setError(message);
      console.error('[useTransactionStats] Error:', message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, loading, error, refetch: fetchStats };
};

export default useTransactionStats;
