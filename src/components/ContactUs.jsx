import { motion } from 'framer-motion';
import { Box, Typography, Paper, TextField, Button, Snackbar, Alert, CircularProgress } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SendIcon from '@mui/icons-material/Send';
import React, { useState, useRef } from 'react';

const ContactUs = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const textFieldStyles = {
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: 'rgba(0, 0, 0, 0.23)',
      },
      '&:hover fieldset': {
        borderColor: 'rgba(0, 0, 0, 0.87)',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#1a237e',
      },
      '&.Mui-error fieldset': {
        borderColor: '#d32f2f',
      }
    },
    '& .MuiInputLabel-root': {
      color: 'rgba(0, 0, 0, 0.6)',
      '&.Mui-focused': {
        color: '#1a237e',
      },
      '&.Mui-error': {
        color: '#d32f2f',
      }
    },
    '& .MuiFormHelperText-root': {
      marginLeft: 0
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const validateEmail = (email) => {
    const regex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    return regex.test(email);
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
      isValid = false;
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
      isValid = false;
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = 'Subject must be at least 3 characters';
      isValid = false;
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const contactInfo = {
    email: 'contact@vrsoftec.com',
    location: 'Chennai, Tamil Nadu, India',
    workingHours: 'Mon - Sat: 9:00 AM - 6:00 PM IST'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form before submission
    if (!validateForm()) {
      setSnackbar({
        open: true,
        message: 'Please fix the errors in the form',
        severity: 'error'
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('https://formsubmit.co/ajax/contact@vrsoftec.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _captcha: false
        })
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSnackbar({
        open: true,
        message: 'Message sent successfully! We will get back to you soon.',
        severity: 'success'
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

    } catch (error) {
      console.error('Error sending email:', error);
      setSnackbar({
        open: true,
        message: 'Failed to send message. Please try again later.',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const ContactItem = ({ icon, title, value }) => (
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center', 
      mb: 4,
      gap: 4,
      transition: 'transform 0.3s ease',
      '&:hover': {
        transform: 'translateX(10px)'
      }
    }}>
      <Box sx={{ 
        width: '64px',
        height: '64px',
        borderRadius: '16px',
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9))',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
      }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="subtitle1" color="primary" sx={{ 
          fontWeight: 600, 
          mb: 1,
          lineHeight: 1.2,
          fontSize: { xs: '1.1rem', sm: '1.2rem' },
          color: '#1a237e'
        }}>
          {title}
        </Typography>
        <Typography variant="body1" sx={{ 
          lineHeight: 1.6, 
          color: '#424242',
          fontSize: { xs: '1rem', sm: '1.1rem' }
        }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box 
      id="contact"
      sx={{ 
        py: 10,
        background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 30%, rgba(100, 181, 246, 0.4) 0%, transparent 70%)',
          pointerEvents: 'none'
        }
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          padding: '0 24px'
        }}
      >
        <Typography
          variant="h3"
          align="center"
          sx={{
            mb: 5,
            fontWeight: 700,
            fontSize: { xs: '2.5rem', sm: '3rem' },
            background: 'linear-gradient(135deg, #64B5F6 0%, #90CAF9 50%, #E3F2FD 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0px 2px 4px rgba(0,0,0,0.1)',
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -8,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '120px',
              height: '4px',
              background: 'linear-gradient(90deg, #64B5F6 0%, #90CAF9 100%)',
              borderRadius: '2px',
              boxShadow: '0 2px 4px rgba(100, 181, 246, 0.3)'
            }
          }}
        >
          Get In Touch
        </Typography>

        <Typography
          variant="h6"
          align="center"
          sx={{
            mb: 8,
            color: '#fff',
            maxWidth: '700px',
            mx: 'auto',
            fontWeight: 500,
            textShadow: '0 2px 4px rgba(0,0,0,0.2)',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            padding: '20px',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          Ready to start your next project? We're here to help transform your ideas into reality.
        </Typography>

        <Paper
          elevation={0}
          sx={{
            p: 4,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: 4,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
          }}
        >
          <Box sx={{ 
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4
          }}>
            {/* Left Section - Contact Details */}
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="h4"
                color="secondary"
                sx={{ mb: 4, fontWeight: 700 }}
              >
                Contact Information
              </Typography>

              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 5,
                alignItems: { xs: 'center', md: 'flex-start' },
                mt: 4
              }}>
                <ContactItem 
                  icon={<EmailIcon sx={{ fontSize: 32, color: '#1a237e' }} />} 
                  title="Email" 
                  value='contact@vrsoftec.com' 
                />
                <ContactItem 
                  icon={<LocationOnIcon sx={{ fontSize: 32, color: '#1a237e' }} />} 
                  title="Location" 
                  value={contactInfo.location} 
                />
                <ContactItem 
                  icon={<AccessTimeIcon sx={{ fontSize: 32, color: '#1a237e' }} />} 
                  title="Working Hours" 
                  value={contactInfo.workingHours} 
                />
              </Box>
            </Box>

            {/* Right Section - Contact Form */}
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="h4"
                color="secondary"
                sx={{ mb: 4, fontWeight: 700 }}
              >
                Send Message
              </Typography>

              <Box component="form" ref={form} onSubmit={handleSubmit} sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  margin="normal"
                  required
                  error={!!errors.name}
                  helperText={errors.name}
                  sx={{ 
                    mb: 2,
                    ...textFieldStyles
                  }}
                  disabled={loading}
                />
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  margin="normal"
                  required
                  error={!!errors.email}
                  helperText={errors.email}
                  sx={{ 
                    mb: 2,
                    ...textFieldStyles
                  }}
                  disabled={loading}
                />
                <TextField
                  fullWidth
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  margin="normal"
                  required
                  error={!!errors.subject}
                  helperText={errors.subject}
                  sx={{ 
                    mb: 2,
                    ...textFieldStyles
                  }}
                  disabled={loading}
                />
                <TextField
                  fullWidth
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  margin="normal"
                  required
                  multiline
                  rows={4}
                  error={!!errors.message}
                  helperText={errors.message}
                  sx={{ 
                    mb: 3,
                    ...textFieldStyles
                  }}
                  disabled={loading}
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                  disabled={loading}
                  sx={{
                    background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
                    color: 'white',
                    py: 1.5,
                    px: 4,
                    '&:hover': {
                      background: 'linear-gradient(135deg, #0d47a1 0%, #1a237e 100%)',
                    }
                  }}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </Box>
            </Box>
          </Box>
        </Paper>
      </motion.div>

      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity} 
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ContactUs;