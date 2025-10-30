import React from 'react'
import { styled, alpha } from '@mui/material/styles';
import { AppBar, Box, Toolbar, IconButton, Typography, InputBase, Button, ButtonGroup } from '@mui/material';
import { Menu as MenuIcon, Search as SearchIcon, AccountCircle as AccountCircleIcon, Settings as SettingsIcon, Notifications as NotificationsIcon } from '@mui/icons-material';
import { colors } from '@mui/material';

function Header() {
  const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.black, 0.15),
    '&:hover': {
      backgroundColor: alpha(theme.palette.common.black, 0.25),
    },
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      marginLeft: theme.spacing(1),
      width: 'auto',
    },
  }));

  const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }));

  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    width: '100%',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 0),
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      [theme.breakpoints.up('sm')]: {
        width: '12ch',
        '&:focus': {
          width: '20ch',
        },
      },
    },
  }));

  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{ backgroundColor: 'transparent !important', boxShadow: 'none', color: 'black' }}>
          <Toolbar sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="open drawer"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography
              variant="h6"
              noWrap
              component="div"
              sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
            >
            </Typography>
            <Search sx={{ "&:placeholder": { color: '#7B809A' }, backgroundColor: 'transparent', border: '1px solid #7B809A', borderRadius: 2, '&:hover': { backgroundColor: 'rgba(183, 184, 190, 0.21)' } }}>
              <SearchIconWrapper>
                <SearchIcon sx={{ color: '#7B809A' }} />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search here"
                inputProps={{ 'aria-label': 'search' }}
              />
            </Search>
            <AccountCircleIcon sx={{ color: '#7B809A' }} />
            <SettingsIcon sx={{ color: '#7B809A' }} />
            <NotificationsIcon sx={{ color: '#7B809A' }} />
          </Toolbar>
        </AppBar>
        <ButtonGroup sx={{ borderRadius: 2, backgroundColor: '#F8F9FA', padding: '4px 7px', marginTop: '49px' }}>
          {['Messages', 'Social', 'Notifications', 'Backup'].map((text, index) => (
            <Button
              key={text}
              disableElevation
              sx={{
                border: 'none',
                borderRadius: index === 0 ? '8px 0 0 8px' : index === 3 ? '0 8px 8px 0' : 0,
                backgroundColor: index === 0 ? 'white' : 'transparent',
                boxShadow: index === 0 ? '0px 4px 10px rgba(0, 0, 0, 0.15)' : 'none',
                fontWeight: index === 0 ? 'bold' : 'normal',
                color: index === 0 ? 'black' : '#7B809A',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.05)',
                  color: 'black',
                  boxShadow: index === 0 ? '0px 4px 15px rgba(0, 0, 0, 0.2)' : 'none',
                },
              }}
            >
              {text}
            </Button>
          ))}
        </ButtonGroup>
      </Box>
    </div>
  )
}

export default Header;