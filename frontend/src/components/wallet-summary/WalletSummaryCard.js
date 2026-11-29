import React from 'react';
import { Box, Card, CardContent, Typography, Chip, Skeleton, Divider } from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import useWalletSummary from '../../hooks/useWalletSummary';
import { formatCurrency, getAmountSign } from '../../utils/formatCurrency';

/**
 * WalletSummaryCard
 * Displays a quick overview of a wallet: balance, IBAN, and transaction count.
 * Uses the new GET /api/v1/wallets/:id/summary endpoint.
 *
 * Added by: Pranav
 *
 * @param {object} props
 * @param {number} props.walletId - ID of the wallet to display summary for
 */
const WalletSummaryCard = ({ walletId }) => {
  const { summary, loading, error } = useWalletSummary(walletId);

  if (loading) {
    return (
      <Card sx={{ minWidth: 280, borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Skeleton variant="text" width="60%" height={32} />
          <Skeleton variant="text" width="40%" height={48} sx={{ mt: 1 }} />
          <Skeleton variant="text" width="80%" height={24} sx={{ mt: 1 }} />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card sx={{ minWidth: 280, borderRadius: 3, boxShadow: 3, bgcolor: '#fff3f3' }}>
        <CardContent>
          <Typography color="error" variant="body2">
            {error}
          </Typography>
        </CardContent>
      </Card>
    );
  }

  if (!summary) return null;

  const sign = getAmountSign(summary.balance);
  const balanceColor =
    sign === 'positive' ? 'success.main' : sign === 'negative' ? 'error.main' : 'text.primary';

  return (
    <Card sx={{ minWidth: 280, borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        {/* Wallet Name + Icon */}
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <AccountBalanceWalletIcon color="primary" />
          <Typography variant="h6" fontWeight={600}>
            {summary.walletName}
          </Typography>
        </Box>

        {/* IBAN */}
        <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1 }}>
          {summary.iban}
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        {/* Balance */}
        <Typography variant="subtitle2" color="text.secondary">
          Current Balance
        </Typography>
        <Typography variant="h4" fontWeight={700} color={balanceColor} sx={{ mt: 0.5 }}>
          {formatCurrency(summary.balance, summary.currency || 'USD')}
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        {/* Transaction Count */}
        <Box display="flex" alignItems="center" gap={1}>
          <SwapHorizIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            Total Transactions:
          </Typography>
          <Chip
            label={summary.totalTransactions}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default WalletSummaryCard;
