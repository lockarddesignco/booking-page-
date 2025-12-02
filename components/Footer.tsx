import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-8 border-t border-white/5 text-center relative z-10 bg-[#03080c]">
        <p className="text-gray-600 text-xs tracking-widest uppercase">
            © {new Date().getFullYear()} Lockard Design Co. All rights reserved.
        </p>
    </footer>
  );
};

export default Footer;