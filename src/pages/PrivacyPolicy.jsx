import React from 'react';
import { Box, Container, Typography, Paper, Divider, Button } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const PrivacyPolicy = () => {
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
              Privacy Policy
            </Typography>

            <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
              Last updated: {new Date().toLocaleDateString()}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <Section
                title="1. Information We Collect"
                content="We collect information that you provide directly to us, including name, email address, phone number, and company details when you register for our services. We also automatically collect certain information about your device when you use our services."
              />

              <Section
                title="2. How We Use Your Information"
                content="We use the information we collect to provide, maintain, and improve our services, communicate with you, and comply with legal obligations. This includes processing your transactions, sending you technical notices, and responding to your support requests."
              />

              <Section
                title="3. Information Sharing"
                content="We do not sell your personal information. We may share your information with third-party service providers who assist us in providing our services, subject to confidentiality agreements. We may also share information to comply with legal obligations or protect our rights."
              />

              <Section
                title="4. Data Security"
                content="We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure."
              />

              <Section
                title="5. Your Rights"
                content="You have the right to access, correct, or delete your personal information. You can also object to processing and request data portability. Contact us to exercise these rights."
              />

              <Section
                title="6. Cookies"
                content="We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or indicate when a cookie is being sent."
              />

              <Section
                title="7. Changes to This Policy"
                content="We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the 'last updated' date."
              />

              <Section
                title="8. Contact Us"
                content="If you have any questions about this privacy policy, please contact us at rdsofteck@gmail.com"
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

export default PrivacyPolicy;
