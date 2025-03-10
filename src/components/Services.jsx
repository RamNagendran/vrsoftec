import React from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  useTheme,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  useMediaQuery,
  Container,
  IconButton
} from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import StorageIcon from "@mui/icons-material/Storage";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const services = [
  {
    title: "Backend Development",
    icon: StorageIcon,
    items: [
      "RESTful API Development & Integration",
      "Database Design & Performance Optimization",
      "Microservices Architecture Implementation",
      "Cloud Infrastructure (AWS/Azure/GCP)",
      "Security Implementation & Authentication",
      "Scalable Server Architecture"
    ]
  },
  {
    title: "Frontend Development",
    icon: CodeIcon,
    items: [
      "Responsive Web Applications with Modern UI/UX",
      "Single Page Applications (SPA) using React/Vue/Angular",
      "Progressive Web Apps (PWA) for Offline Access",
      "Performance Optimization & Fast Loading",
      "Interactive UI with Modern Animations"
    ]
  },
  {
    title: "Mobile App Development",
    icon: PhoneIphoneIcon,
    items: [
      "Native iOS App Development (Swift/SwiftUI)",
      "Native Android App Development (Kotlin)",
      "Cross-platform Apps (React Native/Flutter)",
      "App Store & Play Store Deployment",
      "Push Notifications & Real-time Updates",
      "Mobile UI/UX Design"
    ]
  },
];

const Services = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [selectedService, setSelectedService] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleCardClick = (index) => {
    if (!isAnimating && index !== selectedService) {
      setIsAnimating(true);
      setSelectedService(index);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const handlePrevService = () => {
    if (!isAnimating && selectedService > 0) {
      setIsAnimating(true);
      setSelectedService(prev => prev - 1);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const handleNextService = () => {
    if (!isAnimating && selectedService < services.length - 1) {
      setIsAnimating(true);
      setSelectedService(prev => prev + 1);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  if (!services || services.length === 0) {
    return null;
  }

  const currentService = services[selectedService] || services[0];

  return (
    <Box
      id="services"
      sx={{
        minHeight: "65vh",
        py: 2,
        background: `linear-gradient(135deg, 
          #0A192F 0%, 
          #20407D 50%,
          #0A192F 100%)`,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 30%, rgba(64, 169, 255, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h6"
          sx={{
            color: "#40A9FF",
            fontWeight: 600,
            mb: 0.5,
            textAlign: "center"
          }}
        >
          OUR SERVICES
        </Typography>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            mb: 2,
            textAlign: "center",
            background: 'linear-gradient(45deg, #40A9FF 30%, #69C0FF 90%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          What We Offer
        </Typography>

        <Box sx={{ position: "relative", minHeight: 250 }}>
          {/* Mobile View */}
          <Box
            sx={{
              display: { xs: "block", md: "none" },
              '& .MuiCard-root': {
                mb: 2,
                background: `linear-gradient(135deg, 
                  rgba(10, 25, 47, 0.9) 0%, 
                  rgba(32, 64, 125, 0.9) 100%)`,
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(64, 169, 255, 0.2)',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 10px 30px rgba(64, 169, 255, 0.2)',
                  border: '1px solid rgba(64, 169, 255, 0.4)'
                }
              }
            }}
          >
            {services.map((service, index) => (
              <Card
                key={index}
                sx={{
                  p: 3,
                  color: '#fff'
                }}
              >
                <Box sx={{ mb: 2, color: '#40A9FF' }}>{React.createElement(service.icon, { sx: { fontSize: 40 } })}</Box>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                  {service.title}
                </Typography>
                <Box sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                  {service.items.map((item, i) => (
                    <Typography key={i} sx={{}}>
                      • {item}
                    </Typography>
                  ))}
                </Box>
              </Card>
            ))}
          </Box>

          {/* Desktop View */}
          <Box
            sx={{
              display: { xs: "none", md: "block" },
              position: "relative",
              height: 450,
              perspective: "2000px",
              overflow: "hidden"
            }}
          >
            {/* Navigation Buttons */}
            <IconButton
              onClick={handlePrevService}
              disabled={selectedService === 0 || isAnimating}
              sx={{
                position: 'absolute',
                left: 20,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 2,
                color: '#40A9FF',
                bgcolor: 'rgba(10, 25, 47, 0.8)',
                backdropFilter: 'blur(10px)',
                '&:hover': {
                  bgcolor: 'rgba(32, 64, 125, 0.8)',
                },
                '&.Mui-disabled': {
                  color: 'rgba(64, 169, 255, 0.3)',
                }
              }}
            >
              <KeyboardArrowLeftIcon sx={{ fontSize: 28 }} />
            </IconButton>
            <IconButton
              onClick={handleNextService}
              disabled={selectedService === services.length - 1 || isAnimating}
              sx={{
                position: 'absolute',
                right: 20,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 2,
                color: '#40A9FF',
                bgcolor: 'rgba(10, 25, 47, 0.8)',
                backdropFilter: 'blur(10px)',
                '&:hover': {
                  bgcolor: 'rgba(32, 64, 125, 0.8)',
                },
                '&.Mui-disabled': {
                  color: 'rgba(64, 169, 255, 0.3)',
                }
              }}
            >
              <KeyboardArrowRightIcon sx={{ fontSize: 28 }} />
            </IconButton>

            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d'
              }}
            >
              {services.map((service, index) => {
                const angle = (index - selectedService) * 60;
                const radius = 350;
                const z = radius * Math.cos((angle * Math.PI) / 180);
                const x = radius * Math.sin((angle * Math.PI) / 180);
                const scale = (z + radius) / (2 * radius);
                const isSelected = index === selectedService;

                return (
                  <Card
                    key={index}
                    sx={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) scale(${scale})`,
                      width: 300,
                      height: 340,
                      p: 2,
                      transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                      cursor: isAnimating ? "default" : "pointer",
                      opacity: Math.max(0.3, scale),
                      visibility: scale < 0.3 ? "hidden" : "visible",
                      pointerEvents: isAnimating || !isSelected ? "none" : "auto",
                      background: `linear-gradient(135deg, 
                        rgba(10, 25, 47, ${scale}) 0%, 
                        rgba(32, 64, 125, ${scale}) 100%)`,
                      backdropFilter: 'blur(10px)',
                      border: `1px solid rgba(64, 169, 255, ${scale * 0.4})`,
                      boxShadow: isSelected ? '0 10px 30px rgba(64, 169, 255, 0.25)' : 'none',
                      color: '#fff',
                      '&:hover': isSelected ? {
                        border: `1px solid rgba(64, 169, 255, ${scale * 0.8})`,
                        boxShadow: '0 10px 30px rgba(64, 169, 255, 0.2)'
                      } : {}
                    }}
                    onClick={() => handleCardClick(index)}
                  >
                    <Box
                      sx={{
                        mb: 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1
                      }}
                    >
                      <Box sx={{
                        color: '#40A9FF',
                        bgcolor: 'rgba(64, 169, 255, 0.1)',
                        p: 0.75,
                        borderRadius: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: `scale(${scale})`,
                        transformOrigin: 'left'
                      }}>
                        <Box component={service.icon} sx={{ fontSize: 24 }} />
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          transform: `scale(${scale})`,
                          transformOrigin: 'left',
                          fontSize: '1.1rem'
                        }}
                      >
                        {service.title}
                      </Typography>
                    </Box>
                    <Box sx={{
                      color: 'rgba(255, 255, 255, 0.85)',
                      transform: `scale(${scale})`,
                      transformOrigin: 'left',
                      mt: '20px'
                    }}>
                      {service.items.map((item, i) => (
                        <Typography
                          key={i}
                          sx={{
                            mb: 1.25,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.75,
                            fontSize: '0.85rem',
                            lineHeight: 1.6,
                            letterSpacing: '0.3px',
                            '& .MuiSvgIcon-root': {
                              minWidth: '4px',
                              mt: '1px'
                            },
                            '& span': {
                              flex: 1,
                              fontWeight: 300
                            }
                          }}
                        >
                          <FiberManualRecordIcon sx={{ fontSize: 4, color: '#40A9FF' }} />
                          <span>{item}</span>
                        </Typography>
                      ))}
                    </Box>
                  </Card>
                );
              })}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Services;
