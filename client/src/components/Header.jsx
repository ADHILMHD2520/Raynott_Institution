import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItemButton, ListItemText,
  Menu, MenuItem, Dialog, DialogContent, TextField
} from '@mui/material';
import { Search, Menu as MenuIcon, Language, WhatsApp } from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import schoolLogo from '../assets/logo.png';

export const navigation = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Academics', path: '/academics' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Infrastructure', path: '/infrastructure' },
  { name: 'Facilities', path: '/facilities' },
  { name: 'Student Life', path: '/student-life' },
  { name: 'Activities & Events', path: '/events' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'News & Updates', path: '/news' },
  { name: 'Parent Corner', path: '/parent-corner' },
  { name: 'Student Corner', path: '/student-corner' },
  { name: 'Careers', path: '/careers' },
  { name: 'Contact Us', path: '/contact' }
];

const quickLinks = [
  { name: 'Online Admission', path: '/admissions' },
  { name: 'Pay Fees', path: '/pay-fees' },
  { name: 'Parent Login', path: '/login/parent' },
  { name: 'Student Login', path: '/login/student' },
  { name: 'Staff Login', path: '/login/staff' }
];

const searchable = [...navigation, ...quickLinks, { name: 'Leadership & Values', path: '/about/leadership' }];
const WHATSAPP_URL = 'https://wa.me/911234567890';
const languages = ['English', 'Hindi', 'Malayalam'];

const Header = () => {
  const [drawer, setDrawer] = useState(false);
  const [langEl, setLangEl] = useState(null);
  const [lang, setLang] = useState('English');
  const [aboutEl, setAboutEl] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const matches = searchable.filter((n) => n.name.toLowerCase().includes(query.toLowerCase()));
  const go = (path) => {
    setSearchOpen(false);
    setAboutEl(null);
    setDrawer(false);
    setQuery('');
    navigate(path);
  };

  return (
    <AppBar position="sticky" sx={{ zIndex: 1100 }}>
      {/* Quick action strip */}
      <Box sx={{ bgcolor: 'secondary.main', display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end', alignItems: 'center', px: 2, gap: 0.5 }}>
        {quickLinks.map((q) => (
          <Button key={q.name} component={RouterLink} to={q.path} color="inherit" size="small" sx={{ fontSize: 12 }}>
            {q.name}
          </Button>
        ))}
        <Button component="a" href={WHATSAPP_URL} target="_blank" rel="noreferrer" color="inherit" size="small" startIcon={<WhatsApp />} sx={{ fontSize: 12 }}>
          WhatsApp
        </Button>
      </Box>

      <Toolbar sx={{ minHeight: { xs: 56, md: 64 } }}>
        <IconButton edge="start" color="inherit" sx={{ mr: 1, display: { xs: 'inline-flex', md: 'none' } }} aria-label="open menu" onClick={() => setDrawer(true)}>
          <MenuIcon />
        </IconButton>

        <Box component={RouterLink} to="/" sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, color: 'inherit', textDecoration: 'none' }}>
          <img src={schoolLogo} alt="Raynott Logo" style={{ height: 40, width: 40, marginRight: 12, borderRadius: '50%' }} />
          <Box>
            <Typography variant="h6" component="div" fontWeight="bold" sx={{ fontSize: { xs: '1rem', md: '1.25rem' }, lineHeight: 1.2 }}>
              RAYNOTT
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9, display: { xs: 'none', sm: 'block' } }}>
              International School · Inspiring Young Minds. Building Global Leaders.
            </Typography>
          </Box>
        </Box>

        <Button component={RouterLink} to="/admissions" variant="contained" color="secondary" sx={{ display: { xs: 'none', sm: 'inline-flex' }, mr: 1 }}>
          Admission Open
        </Button>
        <Button color="inherit" size="small" startIcon={<Language />} onClick={(e) => setLangEl(e.currentTarget)} sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
          {lang}
        </Button>
        <IconButton color="inherit" sx={{ display: { xs: 'inline-flex', sm: 'none' } }} onClick={(e) => setLangEl(e.currentTarget)} aria-label="language">
          <Language />
        </IconButton>
        <IconButton color="inherit" onClick={() => setSearchOpen(true)} aria-label="search">
          <Search />
        </IconButton>
      </Toolbar>

      {/* Main navigation (desktop) */}
      <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center', flexWrap: 'wrap', bgcolor: 'rgba(0,0,0,0.12)', px: 1 }}>
        {navigation.map((item) =>
          item.name === 'About Us' ? (
            <Button key={item.name} color="inherit" size="small" onClick={(e) => setAboutEl(e.currentTarget)} sx={{ fontSize: 13 }}>
              {item.name}
            </Button>
          ) : (
            <Button key={item.name} component={RouterLink} to={item.path} color="inherit" size="small" sx={{ fontSize: 13 }}>
              {item.name}
            </Button>
          )
        )}
      </Box>

      <Menu anchorEl={aboutEl} open={Boolean(aboutEl)} onClose={() => setAboutEl(null)}>
        <MenuItem onClick={() => go('/about')}>Our Story, Vision & Mission</MenuItem>
        <MenuItem onClick={() => go('/about/leadership')}>Values, Messages & Leadership</MenuItem>
      </Menu>

      <Menu anchorEl={langEl} open={Boolean(langEl)} onClose={() => setLangEl(null)}>
        {languages.map((l) => (
          <MenuItem key={l} selected={l === lang} onClick={() => { setLang(l); setLangEl(null); }}>{l}</MenuItem>
        ))}
      </Menu>

      <Dialog open={searchOpen} onClose={() => setSearchOpen(false)} fullWidth maxWidth="sm">
        <DialogContent>
          <TextField autoFocus fullWidth placeholder="Search pages..." value={query} onChange={(e) => setQuery(e.target.value)} />
          <List>
            {matches.map((m) => (
              <ListItemButton key={m.path + m.name} onClick={() => go(m.path)}>
                <ListItemText primary={m.name} />
              </ListItemButton>
            ))}
            {matches.length === 0 && <ListItemText sx={{ p: 2 }} primary="No pages found" />}
          </List>
        </DialogContent>
      </Dialog>

      <Drawer anchor="left" open={drawer} onClose={() => setDrawer(false)}>
        <Box sx={{ width: 260 }}>
          <List>
            {[...navigation, { name: 'Leadership & Values', path: '/about/leadership' }, ...quickLinks].map((n) => (
              <ListItemButton key={n.path + n.name} onClick={() => go(n.path)}>
                <ListItemText primary={n.name} />
              </ListItemButton>
            ))}
            <ListItemButton component="a" href={WHATSAPP_URL} target="_blank">
              <ListItemText primary="WhatsApp Enquiry" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Header;
