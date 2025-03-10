import React from 'react';
import { Box, Container, Typography, Paper, Divider, Button } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const TermsOfService = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: 8,
        background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e7eb 100%)'
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Box sx={{ mb: 4 }}>
            <Button
              variant="contained"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate('/')}
              sx={{
                bgcolor: '#1a237e',
                color: 'white',
                '&:hover': {
                  bgcolor: '#0d47a1'
                }
              }}
            >
              Back to Home
            </Button>
          </Box>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 6 },
              borderRadius: 2,
              background: 'white',
              boxShadow: '0 4px 24px rgba(0, 0, 0, 0.05)'
            }}
          >
            <Typography variant="h3" sx={{ mb: 4, fontWeight: 700, color: '#1a237e' }}>
              Terms of Service
            </Typography>

            <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
              Last updated: {new Date().toLocaleDateString()}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <Section
                title="1. Acceptance of Terms"
                content="By accessing and using VR Softec's services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services."
              />

              <Section
                title="2. Description of Services"
                content="VR Softec provides software development, web development, mobile app development, and related IT consulting services. The specific details and scope of services will be outlined in separate service agreements or statements of work."
              />

              <Section
                title="3. User Responsibilities"
                content="You agree to provide accurate and complete information when using our services, maintain the security of your account credentials, and promptly notify us of any unauthorized use of your account. You are responsible for all activities that occur under your account."
              />

              <Section
                title="4. Intellectual Property Rights"
                content="All intellectual property rights in our services, including software, designs, text, graphics, and other content, are owned by or licensed to VR Softec. You may not copy, modify, distribute, sell, or lease any part of our services without our explicit permission."
              />

              <Section
                title="5. Payment Terms"
                content="Payment terms will be specified in your service agreement. All fees are non-refundable unless otherwise specified. Late payments may result in service suspension or termination."
              />

              <Section
                title="6. Limitation of Liability"
                content="To the maximum extent permitted by law, VR Softec shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from or related to the use of our services."
              />

              <Section
                title="7. Confidentiality"
                content="We maintain strict confidentiality of all client information and project details. You agree to keep confidential any proprietary information shared during our service engagement."
              />

              <Section
                title="8. Service Modifications"
                content="We reserve the right to modify, suspend, or discontinue any part of our services at any time. We will provide reasonable notice of any material changes that affect your use of our services."
              />

              <Section
                title="9. Termination"
                content="Either party may terminate the service agreement according to the terms specified therein. Upon termination, you must cease using our services and pay any outstanding fees."
              />

              <Section
                title="10. Governing Law"
                content="These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Chennai, Tamil Nadu."
              />

              <Section
                title="11. Contact Information"
                content="For any questions about these Terms of Service, please contact us at rdsofteck@gmail.com"
              />
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

const Section = ({ title, content }) => (
  <Box>
    <Typography variant="h5" sx={{ mb: 2, fontWeight: 600, color: '#1a237e' }}>
      {title}
    </Typography>
    <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
      {content}
    </Typography>
    <Divider sx={{ mt: 4 }} />
  </Box>
);

export default TermsOfService;
