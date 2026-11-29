import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import Iconify from '../../components/iconify';
import AuthService from '../../services/AuthService';
import HttpService from '../../services/HttpService';
import { formatCurrency } from '../../utils/formatCurrency';

const CARD_GRADIENTS = [
  'linear-gradient(135deg, #0F172A 0%, #1E3A8A 65%, #2563EB 100%)',
  'linear-gradient(135deg, #064E3B 0%, #047857 60%, #10B981 100%)',
  'linear-gradient(135deg, #312E81 0%, #4F46E5 60%, #06B6D4 100%)',
];

export default function Dashboard() {
  const navigate = useNavigate();
  const currentUser = AuthService.getCurrentUser();
  const [wallets, setWallets] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const userId = currentUser?.id;
    if (!userId) return;

    HttpService.getWithAuth(`/wallets/users/${userId}`)
      .then((res) => {
        const list = res?.data ?? res ?? [];
        setWallets(Array.isArray(list) ? list : []);
      })
      .catch(() => {});

    HttpService.getWithAuth(`/transactions/users/${userId}`)
      .then((res) => {
        const payload = res?.data ?? res;
        const list = payload?.content ?? (Array.isArray(payload) ? payload : []);
        setTransactions(list);
      })
      .catch(() => {});
  }, [currentUser?.id]);

  const totalBalance = wallets.reduce((sum, w) => sum + Number(w.balance || 0), 0);
  const totalVolume = transactions.reduce((sum, t) => sum + Number(t.amount || 0), 0);
  const displayName = currentUser?.firstName || 'Pranav';

  const stats = [
    {
      label: 'Total Balance (INR)',
      value: formatCurrency(totalBalance),
      icon: 'mdi:currency-inr',
      accent: '#2563EB',
      bg: '#EFF6FF',
    },
    {
      label: 'Active Wallets',
      value: wallets.length,
      icon: 'ant-design:wallet-outlined',
      accent: '#059669',
      bg: '#ECFDF5',
    },
    {
      label: 'Transactions',
      value: transactions.length,
      icon: 'ant-design:swap-outlined',
      accent: '#7C3AED',
      bg: '#F5F3FF',
    },
    {
      label: 'Transaction Volume',
      value: formatCurrency(totalVolume),
      icon: 'eva:trending-up-fill',
      accent: '#D97706',
      bg: '#FFFBEB',
    },
  ];

  return (
    <>
      <Helmet>
        <title> Dashboard | PayFlow India </title>
      </Helmet>

      <Container maxWidth="xl">
        {/* Hero Banner */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 3,
            color: '#FFFFFF',
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 45%, #1D4ED8 100%)',
            boxShadow: '0 16px 36px rgba(15, 23, 42, 0.22)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: -60,
              right: -40,
              width: 240,
              height: 240,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(52,211,153,0.28) 0%, rgba(52,211,153,0) 70%)',
              pointerEvents: 'none',
            }}
          />
          <CardContent sx={{ p: { xs: 3, md: 4 }, position: 'relative' }}>
            <Stack spacing={2.5}>
              <Box>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
                  <Chip
                    size="small"
                    icon={<Iconify icon="eva:checkmark-circle-2-fill" width={16} sx={{ color: '#34D399 !important' }} />}
                    label="Indian KYC • INR (₹)"
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.12)',
                      color: '#E2E8F0',
                      fontWeight: 600,
                      backdropFilter: 'blur(6px)',
                    }}
                  />
                  <Chip
                    size="small"
                    label="Built by Pranav"
                    sx={{
                      bgcolor: 'rgba(52, 211, 153, 0.18)',
                      color: '#6EE7B7',
                      fontWeight: 700,
                    }}
                  />
                </Stack>
                <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: '-0.02em', mb: 0.75 }}>
                  Namaste, {displayName}
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(226, 232, 240, 0.85)', maxWidth: 640 }}>
                  Manage your INR wallets, UPI &amp; IFSC transfers, and real-time transaction history from one clean command center.
                </Typography>
              </Box>

              <Stack direction="row" alignItems="center" spacing={2} sx={{ pt: 0.5 }} flexWrap="wrap">
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Iconify icon="eva:plus-circle-fill" width={20} />}
                  onClick={() => navigate('/wallets/new')}
                  sx={{
                    bgcolor: '#10B981',
                    color: '#062E22',
                    fontWeight: 700,
                    px: 3,
                    py: 1.2,
                    borderRadius: 2,
                    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)',
                    '&:hover': { bgcolor: '#34D399', transform: 'translateY(-1px)' },
                    transition: 'all 0.2s',
                  }}
                >
                  New Wallet
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<Iconify icon="eva:paper-plane-fill" width={20} />}
                  onClick={() => navigate('/transfers')}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.45)',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    px: 3,
                    py: 1.2,
                    borderRadius: 2,
                    backdropFilter: 'blur(4px)',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    '&:hover': { borderColor: '#FFFFFF', bgcolor: 'rgba(255,255,255,0.15)', transform: 'translateY(-1px)' },
                    transition: 'all 0.2s',
                  }}
                >
                  Transfer Funds
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        {/* Live KPI Row */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item.label}>
              <Card
                sx={{
                  borderRadius: 2.5,
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: '0 4px 18px rgba(15, 23, 42, 0.04)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 10px 24px rgba(15, 23, 42, 0.08)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: item.bg,
                        color: item.accent,
                      }}
                    >
                      <Iconify icon={item.icon} width={24} />
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      LIVE
                    </Typography>
                  </Stack>
                  <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
                    {item.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    {item.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Wallets & Recent Transactions */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={7}>
            <Card sx={{ borderRadius: 2.5, border: '1px solid', borderColor: 'divider', height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2.5 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      My INR Wallets
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Linked UPI IDs &amp; IFSC bank accounts
                    </Typography>
                  </Box>
                  <Button size="small" onClick={() => navigate('/wallets')} endIcon={<Iconify icon="eva:arrow-forward-fill" />}>
                    View All
                  </Button>
                </Stack>

                {wallets.length === 0 ? (
                  <Box
                    sx={{
                      p: 4,
                      textAlign: 'center',
                      borderRadius: 2,
                      bgcolor: 'background.neutral',
                    }}
                  >
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      No wallets yet. Create your first INR wallet to get started.
                    </Typography>
                    <Button variant="contained" size="small" onClick={() => navigate('/wallets/new')}>
                      + Create Wallet
                    </Button>
                  </Box>
                ) : (
                  <Grid container spacing={2}>
                    {wallets.slice(0, 4).map((wallet, idx) => (
                      <Grid item xs={12} sm={6} key={wallet.id}>
                        <Box
                          onClick={() => navigate('/wallets')}
                          sx={{
                            p: 2.5,
                            borderRadius: 2.5,
                            color: '#FFFFFF',
                            cursor: 'pointer',
                            background: CARD_GRADIENTS[idx % CARD_GRADIENTS.length],
                            boxShadow: '0 8px 20px rgba(15, 23, 42, 0.14)',
                            transition: 'transform 0.2s ease',
                            '&:hover': { transform: 'translateY(-2px)' },
                          }}
                        >
                          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, opacity: 0.9 }}>
                              {wallet.name}
                            </Typography>
                            <Iconify icon="mdi:contactless-payment" width={22} sx={{ opacity: 0.85 }} />
                          </Stack>
                          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1.5 }}>
                            {formatCurrency(wallet.balance)}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              display: 'block',
                              fontFamily: 'monospace',
                              opacity: 0.85,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {wallet.iban}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={5}>
            <Card sx={{ borderRadius: 2.5, border: '1px solid', borderColor: 'divider', height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2.5 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Recent Activity
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Latest INR transfers &amp; top-ups
                    </Typography>
                  </Box>
                  <Button size="small" onClick={() => navigate('/transactions')} endIcon={<Iconify icon="eva:arrow-forward-fill" />}>
                    History
                  </Button>
                </Stack>

                {transactions.length === 0 ? (
                  <Box sx={{ p: 4, textAlign: 'center', borderRadius: 2, bgcolor: 'background.neutral' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      No transactions recorded yet.
                    </Typography>
                  </Box>
                ) : (
                  <Stack divider={<Divider sx={{ borderStyle: 'dashed' }} />} spacing={1.75}>
                    {transactions.slice(0, 5).map((tx) => (
                      <Stack key={tx.id} direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ minWidth: 0 }}>
                          <Box
                            sx={{
                              width: 36,
                              height: 36,
                              borderRadius: 1.5,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              bgcolor: '#ECFDF5',
                              color: '#059669',
                              flexShrink: 0,
                            }}
                          >
                            <Iconify icon="eva:diagonal-arrow-right-up-fill" width={18} />
                          </Box>
                          <Box sx={{ minWidth: 0 }}>
                            <Typography variant="subtitle2" noWrap>
                              {tx.description || tx.type?.name || 'Wallet Transfer'}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>
                              {tx.createdAt}
                            </Typography>
                          </Box>
                        </Stack>
                        <Stack alignItems="flex-end" sx={{ flexShrink: 0 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#059669' }}>
                            {formatCurrency(tx.amount)}
                          </Typography>
                          <Chip
                            label={tx.status || 'SUCCESS'}
                            size="small"
                            sx={{ height: 18, fontSize: '0.65rem', fontWeight: 700, bgcolor: '#ECFDF5', color: '#047857' }}
                          />
                        </Stack>
                      </Stack>
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Creator Footer */}
        <Box sx={{ mt: 4, pt: 2, textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            PayFlow India &bull; Designed &amp; Built by <strong>Pranav</strong>
          </Typography>
        </Box>
      </Container>
    </>
  );
}
