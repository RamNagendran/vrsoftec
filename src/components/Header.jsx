import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
  Button,
  useTheme,
  useMediaQuery,
  ListItem,
  ListItemButton,
  ListItemText,
  List,
  Drawer,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { RocketLaunch } from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ProgressBar from "./ProgressBar";
import Logo from '../assets/vrSoftec_logo.png'

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const handleScroll = () => {
      const sections = pages.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const pages = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box sx={{ display: "flex", width: "100%", overflow: "hidden" }}>
      <AppBar
        component="nav"
        position="fixed"
        sx={{
          backgroundColor: "#fff",
          boxShadow: "rgba(17, 17, 26, 0.1) 0px 1px 0px",
          width: "100%"
        }}
      >
        <Toolbar
          sx={{ width: "100%", maxWidth: "100vw", px: { xs: 2, sm: 3 } }}
          className="d-flex justify-content-between align-items-center"
        >
          {isMobile && (
            <Typography
              variant="h6"
              color="secondary"
              sx={{ my: 2, cursor: "pointer" }}
              onClick={() => {
                window.scrollTo(0, 0);
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "5px",
                  width: "100%",
                  marginLeft: "22px",
                }}
              >
                <img src={Logo} alt="VRSoftec" style={{ width: "60px" }} /> VRSoftec
              </div>
            </Typography>
          )}

          {!isMobile && (
            <Typography
              variant="h6"
              component="div"
              color="secondary"
              sx={{
                flexGrow: 1,
                cursor: "pointer",
              }}
              onClick={() => {
                window.scrollTo(0, 0);
              }}
            >
              <div style={{fontWeight: 800}} className="d-flex justify-content-start align-items-center ms-2">
              <img src={Logo} alt="VRSoftec" style={{ width: "60px" }} /> VRSoftec
              </div>
            </Typography>
          )}
          {!isMobile && (
            <Box
              sx={{ display: "flex", alignItems: "center", flexWrap: "nowrap" }}
            >
              {pages.map((page, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={() => handleNavClick(page.href)}
                    sx={{
                      color: activeSection === page.href.substring(1) ? 'secondary.main' : 'secondary.main',
                      fontWeight: 700,
                      mx: 1,
                      "&:hover": {
                        backgroundColor: "transparent",
                      },
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        width: activeSection === page.href.substring(1) ? '100%' : '0%',
                        height: '2px',
                        bottom: 0,
                        left: '50%',
                        backgroundColor: 'secondary.main',
                        transition: 'width 0.3s ease-in-out, left 0.3s ease-in-out',
                        transform: 'translateX(-50%)'
                      },
                      '&:hover::after': {
                        width: '100%',
                        left: '50%'
                      }
                    }}
                  >
                    {page.name}
                  </Button>
                </motion.div>
              ))}
            </Box>
          )}
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              className="ms-1"
            >
              <MenuIcon sx={{ fontSize: "2rem" }} />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          variant="temporary"
          anchor="left"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          PaperProps={{
            sx: {
              backgroundColor: theme.palette.secondary.main,
              width: "100%",
              maxWidth: "300px",
              height: "100%",
              p: 2,
            },
          }}
          ModalProps={{
            keepMounted: true,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6" color="white">
              <div className="d-flex align-items-center">
                <RocketLaunch sx={{ color: "white" }} /> VRSoftec
              </div>
            </Typography>
            <IconButton onClick={handleDrawerToggle}>
              <CloseIcon sx={{ color: "white" }} />
            </IconButton>
          </Box>
          <List>
            {pages.map((item, index) => (
              <ListItem key={index} disablePadding>
                <ListItemButton
                  onClick={() => {
                    handleNavClick(item.href);
                    handleDrawerToggle();
                  }}
                  sx={{
                    color: "white",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                    },
                  }}
                >
                  <ListItemText primary={item.name} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>
      </nav>
      <Box component="main" sx={{ width: "100%" }}>
        <Toolbar />
      </Box>
      <ProgressBar/>
    </Box>
  );
};

export default Header;
