import type { MouseEvent, ReactNode } from 'react';
import { AppBar, Box, Button, Container, Toolbar } from '@mui/material';
import { createLink, useNavigate } from '@tanstack/react-router';
import Logo from './Logo';
import { clearToken, getToken } from '../auth/session';
import { useNotify } from '../notifications/useNotify';

// A Material UI button that works as a router link.
// The router adds the "active" class when its page is open.
const NavLink = createLink(Button);

const navLinkSx = {
  px: { xs: 1, sm: 1.5 },
  minWidth: 0,
  fontSize: { xs: 13, sm: 14 },
  whiteSpace: 'nowrap',
  color: 'text.secondary',
  '&:hover': { color: 'text.primary' },
  '&.active': { color: 'text.primary', bgcolor: 'action.selected' },
} as const;

/** Shared page frame: navigation bar on top, page content below. */
const Layout = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const notify = useNotify();
  const isLoggedIn = Boolean(getToken());

  // Guests stay on the current page and are told why.
  const handleMyGamesClick = (e: MouseEvent) => {
    if (!getToken()) {
      e.preventDefault();
      notify('Please log in to view your saved games.', 'info');
    }
  };

  const handleLoginLogout = () => {
    if (isLoggedIn) clearToken();
    navigate({ to: '/' });
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'background.default',
          backgroundImage: 'none',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: { xs: 1, sm: 3 } }}>
            {/* Phones don't have room for the name next to the links */}
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Logo />
            </Box>

            <Box component="nav" sx={{ display: 'flex', gap: 0.5, flexGrow: 1 }}>
              <NavLink to="/app" sx={navLinkSx}>Search</NavLink>
              <NavLink to="/explore" sx={navLinkSx}>Explore</NavLink>
              <NavLink to="/my-games" sx={navLinkSx} onClick={handleMyGamesClick}>
                My games
              </NavLink>
            </Box>

            <Button
              size="small"
              variant={isLoggedIn ? 'outlined' : 'contained'}
              onClick={handleLoginLogout}
              sx={{ whiteSpace: 'nowrap' }}
            >
              {isLoggedIn ? 'Log out' : 'Log in'}
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      <Container component="main" maxWidth="lg" sx={{ py: { xs: 3, sm: 5 } }}>
        {children}
      </Container>
    </>
  );
};

export default Layout;
