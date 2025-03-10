import React from 'react';
import { motion } from 'framer-motion';
import { Box, Container, Grid, Card, CardContent, Typography, IconButton, useTheme } from '@mui/material';
import EventIcon from '@mui/icons-material/Event';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import FeedbackIcon from '@mui/icons-material/Feedback';
import WorkIcon from '@mui/icons-material/Work';
import ArticleIcon from '@mui/icons-material/Article';
import InventoryIcon from '@mui/icons-material/Inventory';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import ApartmentIcon from '@mui/icons-material/Apartment';
import PollIcon from '@mui/icons-material/Poll';
import GroupsIcon from '@mui/icons-material/Groups';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import TaskIcon from '@mui/icons-material/Task';
import SchoolIcon from '@mui/icons-material/School';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';

const products = [
  {
    title: 'Event Registration',
    icon: EventIcon,
    features: [
      'User-friendly registration forms',
      'Payment gateway integration',
      'QR code ticket generation',
      'Event analytics dashboard',
      'Automated email notifications'
    ]
  },
  {
    title: 'Recipe Management',
    icon: RestaurantIcon,
    features: [
      'Recipe creation and storage',
      'Ingredient calculation',
      'Nutritional information',
      'Shopping list generation',
      'Recipe sharing capabilities'
    ]
  },
  {
    title: 'Feedback Systems',
    icon: FeedbackIcon,
    features: [
      'Custom feedback forms',
      'Real-time analytics',
      'Sentiment analysis',
      'Response management',
      'Automated reporting'
    ]
  },
  {
    title: 'Job Board Platform',
    icon: WorkIcon,
    features: [
      'Job posting management',
      'Advanced search filters',
      'Application tracking',
      'Resume parsing',
      'Interview scheduling'
    ]
  },
  {
    title: 'Blog Platform',
    icon: ArticleIcon,
    features: [
      'Multi-user support',
      'Rich text editor',
      'Content scheduling',
      'SEO optimization',
      'Social media integration'
    ]
  },
  {
    title: 'Inventory System',
    icon: InventoryIcon,
    features: [
      'Stock tracking',
      'Barcode scanning',
      'Purchase orders',
      'Supplier management',
      'Inventory analytics'
    ]
  },
  {
    title: 'Vehicle Rental',
    icon: DirectionsCarIcon,
    features: [
      'Online booking system',
      'Vehicle tracking',
      'Maintenance scheduling',
      'Digital contracts',
      'Payment processing'
    ]
  },
  {
    title: 'Real Estate Platform',
    icon: ApartmentIcon,
    features: [
      'Property listings',
      'Virtual tours',
      'Agent management',
      'Lead tracking',
      'Document management'
    ]
  },
  {
    title: 'Survey Builder',
    icon: PollIcon,
    features: [
      'Custom survey creation',
      'Response analytics',
      'Multiple question types',
      'Data visualization',
      'Export capabilities'
    ]
  },
  {
    title: 'HR Management',
    icon: GroupsIcon,
    features: [
      'Employee records',
      'Leave management',
      'Payroll processing',
      'Performance tracking',
      'Recruitment pipeline'
    ]
  },
  {
    title: 'Healthcare System',
    icon: LocalHospitalIcon,
    features: [
      'Patient records',
      'Appointment scheduling',
      'Prescription management',
      'Billing integration',
      'Lab results tracking'
    ]
  },
  {
    title: 'Supply Chain',
    icon: LocalShippingIcon,
    features: [
      'Order tracking',
      'Inventory optimization',
      'Supplier portal',
      'Logistics management',
      'Real-time analytics'
    ]
  },
  {
    title: 'Task Management',
    icon: TaskIcon,
    features: [
      'Project organization',
      'Team collaboration',
      'Time tracking',
      'Progress monitoring',
      'Resource allocation'
    ]
  },
  {
    title: 'Institute Management',
    icon: SchoolIcon,
    features: [
      'Student management',
      'Course scheduling',
      'Attendance tracking',
      'Grade management',
      'Parent portal'
    ]
  }
];

const Products = () => {
  const theme = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <Box
      id="products"
      sx={{
        width: '100%',
        display: 'block',
        minHeight: "70vh",
        py: { xs: 4, sm: 6, md: 8 },
        background: `linear-gradient(135deg, 
          #000000 0%, 
          #1a1a1a 50%,
          #000000 100%)`,
        position: 'relative',
        zIndex: 1,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 30%, rgba(100, 181, 246, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: -1
        }
      }}
    >
      <Container 
        maxWidth="lg" 
        sx={{ 
          px: { xs: 2, sm: 3, md: 4 },
          position: 'relative',
          zIndex: 2
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: "#64B5F6",
            fontWeight: 600,
            mb: 1,
            textAlign: "center",
            fontSize: { xs: '1rem', sm: '1.25rem' }
          }}
        >
          OUR PRODUCTS
        </Typography>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            mb: { xs: 3, sm: 4, md: 6 },
            textAlign: "center",
            fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' },
            background: 'linear-gradient(45deg, #64B5F6 30%, #90CAF9 90%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          Solutions We Deliver
        </Typography>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Grid container spacing={{ xs: 2, sm: 2, md: 3 }}>
            {products.map((product, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  variants={cardVariants}
                  whileHover="hover"
                >
                  <Card
                    sx={{
                      height: '100%',
                      background: `linear-gradient(135deg, 
                        rgba(0, 0, 0, 0.95) 0%, 
                        rgba(26, 26, 26, 0.95) 100%)`,
                      backdropFilter: 'blur(10px)',
                      border: '1.5px solid rgba(64, 196, 255, 0.2)',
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
                        transform: { xs: 'none', sm: 'translateY(-5px)' },
                        background: `linear-gradient(135deg, 
                          rgba(26, 35, 126, 0.9) 0%, 
                          rgba(21, 101, 192, 0.9) 100%)`,
                        border: '1px solid rgba(64, 196, 255, 0.4)',
                        boxShadow: '0 10px 30px rgba(64, 196, 255, 0.2)',
                        '&::before': {
                          opacity: 1
                        }
                      }
                    }}
                  >
                    <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: { xs: 1, sm: 2 },
                          mb: { xs: 1.5, sm: 2 }
                        }}
                      >
                        <Box
                          sx={{
                            color: '#64B5F6',
                            bgcolor: 'rgba(0, 0, 0, 0.5)',
                            p: { xs: 0.75, sm: 1 },
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {React.createElement(product.icon, { 
                            sx: { 
                              fontSize: { xs: 24, sm: 28, md: 32 }
                            } 
                          })}
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{
                            color: '#fff',
                            fontWeight: 600,
                            fontSize: { xs: '1rem', sm: '1.25rem' }
                          }}
                        >
                          {product.title}
                        </Typography>
                      </Box>
                      <Box sx={{ mt: { xs: 1.5, sm: 2 } }}>
                        {product.features.map((feature, i) => (
                          <Box
                            key={i}
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 1,
                              mb: 1,
                              color: 'rgba(255, 255, 255, 0.85)'
                            }}
                          >
                            <KeyboardDoubleArrowRightIcon 
                              sx={{ 
                                fontSize: { xs: 14, sm: 16 },
                                color: '#64B5F6',
                                opacity: 0.8
                              }} 
                            />
                            <Typography
                              sx={{
                                fontSize: { xs: '0.8rem', sm: '0.9rem' },
                                letterSpacing: '0.3px',
                                lineHeight: 1.5
                              }}
                            >
                              {feature}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Products;