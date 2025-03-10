import { Box, Container, Grid, Typography, useTheme, Card } from "@mui/material";
import { motion } from "framer-motion";
import CodeIcon from "@mui/icons-material/Code";
import SpeedIcon from "@mui/icons-material/Speed";
import SecurityIcon from "@mui/icons-material/Security";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import HandshakeIcon from '@mui/icons-material/Handshake';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';

const About = () => {
  const theme = useTheme();

  const features = [
    {
      icon: <CodeIcon sx={{ fontSize: 40 }} />,
      title: "Modern Development",
      description: "Utilizing the latest technologies and frameworks to build cutting-edge solutions."
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 40 }} />,
      title: "Fast Delivery",
      description: "Efficient development process to bring your ideas to life quickly."
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      title: "Security First",
      description: "Built-in security measures to protect your data from day one."
    },
    {
      icon: <HandshakeIcon sx={{ fontSize: 40 }} />,
      title: "Personal Attention",
      description: "Direct communication and collaboration throughout your project."
    },
    {
      icon: <WorkspacePremiumIcon sx={{ fontSize: 40 }} />,
      title: "Quality Focus",
      description: "Committed to delivering high-quality, well-tested solutions."
    },
    {
      icon: <SupportAgentIcon sx={{ fontSize: 40 }} />,
      title: "Reliable Support",
      description: "Dedicated support to ensure your project runs smoothly."
    }
  ];

  return (
    <Box
      id="about"
      sx={{
        py: 10,
        background: `linear-gradient(135deg, 
          #0B1120 0%, 
          #1A237E 50%,
          #0B1120 100%)`,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 30%, rgba(64, 196, 255, 0.2) 0%, transparent 70%)',
          pointerEvents: 'none'
        }
      }}
    >
      <Container>
        <Grid container spacing={6}>
          {/* Left side - Main content */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: "#40C4FF",
                  fontWeight: 600,
                  mb: 2
                }}
              >
                ABOUT US
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 4,
                  background: 'linear-gradient(45deg, #40C4FF 30%, #00B0FF 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Transforming Ideas into Digital Excellence
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  mb: 3,
                  fontSize: "1.1rem",
                  color: "rgba(255, 255, 255, 0.8)",
                  lineHeight: 1.8
                }}
              >
                We're a dynamic team of passionate developers and innovators, ready to bring fresh perspectives to your digital challenges. Armed with cutting-edge technologies and creative thinking, we're here to transform your ideas into powerful, modern solutions.
              </Typography>
              <Box
                sx={{
                  mt: 4,
                  p: 3,
                  borderRadius: 2,
                  bgcolor: 'background.paper',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
              >
                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <Typography variant="h6" color="#40C4FF" sx={{ fontWeight: 700, mb: 1 }}>
                      Innovation
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Fresh ideas and modern solutions
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="h6" color="#40C4FF" sx={{ fontWeight: 700, mb: 1 }}>
                      Dedication
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Committed to your success
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </motion.div>
          </Grid>

          {/* Right side - Feature cards */}
          <Grid item xs={12} md={6}>
            <Grid container spacing={2}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card
                      sx={{
                        p: 3,
                        height: 200,
                        display: 'flex',
                        flexDirection: 'column',
                        background: `linear-gradient(135deg, 
                          rgba(26, 35, 126, 0.9) 0%, 
                          rgba(21, 101, 192, 0.9) 100%)`,
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(64, 196, 255, 0.2)',
                        transition: 'all 0.3s ease-in-out',
                        position: 'relative',
                        overflow: 'hidden',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: 'radial-gradient(circle at 100% 100%, rgba(64, 196, 255, 0.3) 0%, transparent 50%)',
                          opacity: 0,
                          transition: 'opacity 0.3s ease-in-out'
                        },
                        '&:hover': {
                          transform: 'translateY(-5px)',
                          boxShadow: '0 10px 30px rgba(64, 196, 255, 0.2)',
                          border: '1px solid rgba(64, 196, 255, 0.4)',
                          '&::before': {
                            opacity: 1
                          }
                        }
                      }}
                    >
                      <Box 
                        sx={{ 
                          color: '#40C4FF',
                          mb: 2,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1
                        }}
                      >
                        {feature.icon}
                        <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
                          {feature.title}
                        </Typography>
                      </Box>
                      <Typography 
                        variant="body2" 
                        sx={{
                          flexGrow: 1,
                          lineHeight: 1.6,
                          color: 'rgba(255, 255, 255, 0.8)'
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
