import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const WhatsAppButton: React.FC = () => {
  return (
    <AnimatePresence>
      <motion.a
        href="https://wa.me/85259873760"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white rounded-full p-4 shadow-lg hover:bg-[#128C7E] transition-colors z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        exit={{ scale: 0, opacity: 0 }}
      >
        <i className="ri-whatsapp-line text-2xl"></i>
      </motion.a>
    </AnimatePresence>
  );
};

export default WhatsAppButton;
