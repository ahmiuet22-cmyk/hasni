import React from 'react';

interface NavbarProps {
  onOpenHelp?: () => void;
  onQuickUpload?: () => void;
}

// Clean empty navbar as requested ("oper navbar mn kuch na rkho")
export const Navbar: React.FC<NavbarProps> = () => {
  return null;
};
