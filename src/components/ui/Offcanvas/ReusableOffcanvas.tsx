import React from 'react';
import { Box, Drawer, IconButton, Typography } from '@mui/material';
import { X } from 'lucide-react';

interface ReusableOffcanvasProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subTitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  anchor?: 'left' | 'right' | 'top' | 'bottom';
  width?: string | number;
}

const ReusableOffcanvas: React.FC<ReusableOffcanvasProps> = ({
  isOpen,
  onClose,
  title,
  subTitle,
  children,
  footer,
  anchor = 'right',
  width = 450,
}) => {
  return (
    <Drawer
      anchor={anchor}
      open={isOpen}
      onClose={onClose}
      PaperProps={{
        sx: { 
          width: { xs: '100%', sm: width }, 
          backgroundColor: 'var(--card-bg)',
          borderTopLeftRadius: anchor === 'right' ? { sm: 16 } : 0,
          borderBottomLeftRadius: anchor === 'right' ? { sm: 16 } : 0,
          boxShadow: '-24px 0 48px -24px rgba(0,0,0,0.25)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }
      }}
    >
      <Box sx={{ p: 0, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Header */}
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            px: 3,
            py: 2.25,
            background: 'var(--card-header-bg)',
            borderBottom: '1px solid var(--card-header-border)',
            boxShadow: 'inset 4px 0 0 var(--primary)' 
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--foreground)', fontSize: '1.125rem', lineHeight: 1.25 }}>
              {title}
            </Typography>
            {subTitle && (
              <Typography variant="body2" sx={{ color: 'var(--muted)', mt: 0.5 }}>
                {subTitle}
              </Typography>
            )}
          </Box>
          <IconButton onClick={onClose} aria-label="Close" sx={{ color: 'var(--muted)', borderRadius: '10px', '&:hover': { color: 'var(--primary)', backgroundColor: 'var(--surface-hover)' } }}>
            <X size={20} />
          </IconButton>
        </Box>

        {/* Body */}
        <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3 }}>
          {children}
        </Box>

        {/* Footer */}
        {footer && (
          <Box 
            sx={{ 
              px: 3,
              py: 2,
              borderTop: '1px solid var(--table-border)',
              backgroundColor: 'var(--modal-footer)',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2
            }}
          >
            {footer}
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default ReusableOffcanvas;
