import React from 'react';
import { Box, Container, Typography, Button, Grid } from '@mui/material';
import { motion } from "framer-motion";
import Home8 from '../assets/home-img8.jpg';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Logo from '../assets/vrSoftec_logo.png'

function Herosection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <Box
      id="home"
      sx={{
        background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e7eb 100%)',
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 8, md: 12 },
        pb: { xs: 8, md: 12 },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 30%, rgba(29, 78, 216, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6} order={{ xs: 2, md: 1 }}>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={itemVariants}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <img src={Logo} alt="VRSoftec" style={{ width: "60px" }} />
                  <Typography 
                    variant="overline" 
                    sx={{ 
                      color: '#1a237e',
                      fontSize: '1.1rem',
                      letterSpacing: 2,
                      fontWeight: 600
                    }}
                  >
                    WELCOME TO VR SOFTEC
                  </Typography>
                </Box>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    fontWeight: 700,
                    color: '#1a237e',
                    mb: 3,
                    lineHeight: 1.2
                  }}
                >
                  Your Trusted Technology Partner!
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '1.2rem', md: '1.5rem' },
                    fontWeight: 400,
                    color: '#424242',
                    mb: 4,
                    lineHeight: 1.6
                  }}
                >
                  Empowering businesses through innovative technology and expert software craftsmanship. We transform ideas into powerful digital solutions.
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    href="#contact"
                    sx={{
                      bgcolor: '#1a237e',
                      color: 'white',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      '&:hover': {
                        bgcolor: '#0d47a1',
                        transform: 'translateY(-2px)',
                        transition: 'all 0.3s ease'
                      }
                    }}
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    href="#services"
                    sx={{
                      borderColor: '#1a237e',
                      color: '#1a237e',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      '&:hover': {
                        borderColor: '#0d47a1',
                        bgcolor: 'rgba(13, 71, 161, 0.04)',
                        transform: 'translateY(-2px)',
                        transition: 'all 0.3s ease'
                      }
                    }}
                  >
                    Our Services
                  </Button>
                </Box>
              </motion.div>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={6} order={{ xs: 1, md: 2 }}>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              style={{
                position: 'relative',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  top: '10%',
                  right: '-10%',
                  width: '80%',
                  height: '80%',
                  background: 'radial-gradient(circle, rgba(29, 78, 216, 0.15) 0%, transparent 70%)',
                  zIndex: -1
                }
              }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                }}
              >
                <img
                  src={Home8}
                  alt="VR Softec Technology Solutions"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                  }}
                />
              </motion.div>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Herosection;
