import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Alert,
  Box,
  Button,
  Card,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { LoadingButton } from '@mui/lab';
import { useSnackbar } from 'notistack';
import Iconify from '../../components/iconify';
import Logo from '../../components/logo';
import AuthService from '../../services/AuthService';

const StyledRoot = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(3),
  background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
}));

const StyledCard = styled(Card)(({ theme }) => ({
  width: '100%',
  maxWidth: 480,
  padding: theme.spacing(4),
  borderRadius: 16,
  boxShadow: '0 24px 48px rgba(0, 0, 0, 0.45)',
  backgroundColor: '#FFFFFF',
}));

const STEPS = ['Enter Email / Phone', 'Verify Code', 'New Password'];

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);

  // Form states
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [receivedOtp, setReceivedOtp] = useState('');

  // Step 1: Send OTP
  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!identifier.trim()) {
      enqueueSnackbar('Please enter your email or phone number', { variant: 'warning' });
      return;
    }

    setLoading(true);
    AuthService.sendPasswordResetOtp({ identifier: identifier.trim() })
      .then((res) => {
        setLoading(false);
        const data = res?.data ?? res;
        if (data?.otp) {
          setReceivedOtp(data.otp);
          setOtp(data.otp); // Pre-fill for convenience
        }
        enqueueSnackbar(data?.message || 'Verification code sent!', { variant: 'success' });
        setActiveStep(1);
      })
      .catch((error) => {
        setLoading(false);
        const msg = error.response?.data?.message || error.message || 'Failed to send OTP';
        enqueueSnackbar(msg, { variant: 'error' });
      });
  };

  // Step 2: Validate OTP entered
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (!otp.trim()) {
      enqueueSnackbar('Please enter the 6-digit verification code', { variant: 'warning' });
      return;
    }
    setActiveStep(2);
  };

  // Step 3: Reset password
  const handleResetPassword = (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      enqueueSnackbar('Password must be at least 6 characters', { variant: 'warning' });
      return;
    }
    if (newPassword !== confirmPassword) {
      enqueueSnackbar('Passwords do not match', { variant: 'error' });
      return;
    }

    setLoading(true);
    AuthService.resetPassword({
      identifier: identifier.trim(),
      otp: otp.trim(),
      newPassword,
    })
      .then(() => {
        setLoading(false);
        enqueueSnackbar('Password reset successfully! Please log in.', { variant: 'success' });
        navigate('/login');
      })
      .catch((error) => {
        setLoading(false);
        const msg = error.response?.data?.message || error.message || 'Failed to reset password';
        enqueueSnackbar(msg, { variant: 'error' });
      });
  };

  return (
    <>
      <Helmet>
        <title> Forgot Password | PayFlow India </title>
      </Helmet>

      <StyledRoot>
        <Container maxWidth="xs" sx={{ p: 0 }}>
          <StyledCard>
            <Stack direction="row" alignItems="center" justifyContent="center" sx={{ mb: 3 }}>
              <Logo />
            </Stack>

            <Typography variant="h4" align="center" sx={{ fontWeight: 800, mb: 1 }}>
              Reset Password
            </Typography>
            <Typography variant="body2" align="center" sx={{ color: 'text.secondary', mb: 3 }}>
              Recover your PayFlow India account in 3 simple steps
            </Typography>

            <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
              {STEPS.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {/* STEP 1: Email or Phone */}
            {activeStep === 0 && (
              <Box component="form" onSubmit={handleSendOtp}>
                <Stack spacing={2.5}>
                  <TextField
                    fullWidth
                    label="Email or Indian Phone Number"
                    placeholder="e.g. pranav@payflow.in or +91 9876543210"
                    helperText="We will send a 6-digit verification code"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    autoFocus
                    required
                  />

                  <LoadingButton
                    fullWidth
                    size="large"
                    type="submit"
                    variant="contained"
                    loading={loading}
                    sx={{
                      py: 1.25,
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                    }}
                  >
                    Send Verification Code
                  </LoadingButton>
                </Stack>
              </Box>
            )}

            {/* STEP 2: Enter Verification Code */}
            {activeStep === 1 && (
              <Box component="form" onSubmit={handleVerifyOtp}>
                <Stack spacing={2.5}>
                  {receivedOtp && (
                    <Alert severity="info" sx={{ fontSize: '0.82rem' }}>
                      Demo Code: <strong>{receivedOtp}</strong> (sent to {identifier})
                    </Alert>
                  )}

                  <TextField
                    fullWidth
                    label="6-Digit Verification Code (OTP)"
                    placeholder="e.g. 123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    inputProps={{ maxLength: 6, style: { letterSpacing: 4, textAlign: 'center', fontSize: '1.25rem' } }}
                    autoFocus
                    required
                  />

                  <LoadingButton
                    fullWidth
                    size="large"
                    type="submit"
                    variant="contained"
                    sx={{
                      py: 1.25,
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #047857 0%, #10B981 100%)',
                    }}
                  >
                    Verify Code
                  </LoadingButton>

                  <Button
                    size="small"
                    onClick={() => setActiveStep(0)}
                    startIcon={<Iconify icon="eva:arrow-back-fill" />}
                    sx={{ color: 'text.secondary' }}
                  >
                    Change Email / Phone
                  </Button>
                </Stack>
              </Box>
            )}

            {/* STEP 3: Enter New Password */}
            {activeStep === 2 && (
              <Box component="form" onSubmit={handleResetPassword}>
                <Stack spacing={2.5}>
                  <TextField
                    fullWidth
                    label="New Password"
                    type={showPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    autoFocus
                    helperText="Minimum 6 characters"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                            <Iconify icon={showPassword ? 'eva:eye-fill' : 'eva:eye-off-fill'} />
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Confirm New Password"
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />

                  <LoadingButton
                    fullWidth
                    size="large"
                    type="submit"
                    variant="contained"
                    loading={loading}
                    sx={{
                      py: 1.25,
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                    }}
                  >
                    Set New Password
                  </LoadingButton>
                </Stack>
              </Box>
            )}

            <Divider sx={{ my: 3 }} />

            <Stack direction="row" justifyContent="center" spacing={1}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Remember your password?
              </Typography>
              <Link component={RouterLink} to="/login" variant="subtitle2" sx={{ fontWeight: 700 }}>
                Back to Login
              </Link>
            </Stack>
          </StyledCard>
        </Container>
      </StyledRoot>
    </>
  );
}
