import React from "react";
import { List, ListItemButton, ListItemIcon, ListItemText, Paper } from "@mui/material";
import { Lock, Security, Delete } from "@mui/icons-material";
import PersonIcon from '@mui/icons-material/Person';
import ReceiptIcon from '@mui/icons-material/Receipt';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import CampaignIcon from '@mui/icons-material/Campaign';
import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';

const menuItems = [
  { text: "Profile", icon: <PersonIcon sx={{ color: "#344767" }} /> },
  { text: "Basic Info", icon: <ReceiptIcon sx={{ color: "#344767" }} /> },
  { text: "Change Password", icon: <Lock sx={{ color: "#344767" }} /> },
  { text: "2FA", icon: <Security sx={{ color: "#344767" }} /> },
  { text: "Accounts", icon: <ContactMailIcon sx={{ color: "#344767" }} /> },
  { text: "Notifications", icon: <CampaignIcon sx={{ color: "#344767" }} /> },
  { text: "Sessions", icon: <SettingsApplicationsIcon sx={{ color: "#344767" }} /> },
  { text: "Delete Account", icon: <Delete sx={{ color: "#344767" }} /> },
];

const SidebarMenu = () => {
  return (
    <Paper elevation={3} sx={{ width: 250, padding: 1 }}>
      <List>
        {menuItems.map((item, index) => (
          <ListItemButton key={index}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} sx={{ color: "#344767" }} />
          </ListItemButton>
        ))}
      </List>
    </Paper>
  );
};

export default SidebarMenu;
