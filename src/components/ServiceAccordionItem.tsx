import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, LucideIcon } from 'lucide-react';

interface ServiceAccordionItemProps {
  title: string;
  description: string;
  isOpen: boolean;
  onClick: () => void;
  icon: LucideIcon;
}

export const ServiceAccordionItem: React.FC<ServiceAccordionItemProps> = ({ 
  title, 
  description, 
  isOpen, 
  onClick,
  icon: Icon
}) => {
  return (
    <motion.div 
      initial={false}
      animate={{ 
        backgroundColor: isOpen ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.8)',
        borderColor: isOpen ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.4)'
      }}
      className="border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
    >
      <button
        className="w-full py-5 px-6 flex justify-between items-center text-left focus:outline-none group"
        onClick={onClick}
      >
        <div className="flex items-center gap-4">
          <div className="p-2.5 rounded-full bg-gradient-to-r from-[#AF9356] to-[#8C7335] text-white shadow-sm group-hover:shadow-md transition-all duration-300">
            <Icon size={20} strokeWidth={1.5} />
          </div>
          <span className={`font-serif font-medium text-lg transition-colors ${isOpen ? 'text-[#AF9356]' : 'text-gray-800'}`}>
            {title}
          </span>
        </div>
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#AF9356]' : 'text-gray-400'}`}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-6 px-6 pl-[4.5rem] text-gray-600 leading-relaxed text-sm md:text-base">
              {description}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
