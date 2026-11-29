import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Link, Stack, Typography } from '@mui/material';

const Logo = forwardRef(({ disabledLink = false, sx, ...other }, ref) => {
  const logo = (
    <Stack
      ref={ref}
      direction="row"
      alignItems="center"
      spacing={1.25}
      sx={{ cursor: 'pointer', userSelect: 'none', ...sx }}
      {...other}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #059669 100%)',
          boxShadow: '0 6px 16px rgba(29, 78, 216, 0.28)',
          flexShrink: 0,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M6 5H18M6 9.5H18M13.5 5C15.5 5 16.5 6.3 16.5 7.5C16.5 9.2 15 10.5 12.5 10.5H7.5L15.5 19"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="17.5" r="2.2" fill="#34D399" />
        </svg>
      </Box>
      <Box>
        <Stack direction="row" alignItems="center" spacing={0.75}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              background: 'linear-gradient(90deg, #0F172A 0%, #1D4ED8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            PayFlow
          </Typography>
          <Box
            component="span"
            sx={{
              px: 0.75,
              py: 0.15,
              borderRadius: 1,
              fontSize: '0.62rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              bgcolor: '#ECFDF5',
              color: '#047857',
              border: '1px solid #A7F3D0',
            }}
          >
            IN
          </Box>
        </Stack>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem', display: 'block', lineHeight: 1.1 }}>
          by Pranav
        </Typography>
      </Box>
    </Stack>
  );

  if (disabledLink) {
    return <>{logo}</>;
  }

  return (
    <Link to="/" component={RouterLink} sx={{ display: 'inline-flex', textDecoration: 'none' }}>
      {logo}
    </Link>
  );
});

Logo.propTypes = {
  sx: PropTypes.object,
  disabledLink: PropTypes.bool,
};

export default Logo;
