import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Camera, Image as ImageIcon } from 'lucide-react';

const EmptyState = ({ 
    title = "No items found", 
    description = "Be the first one to create a memory here!", 
    actionLabel, 
    onAction, 
    icon: Icon = Camera 
}) => {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-24 h-24 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mb-6 relative"
            >
                <div className="absolute inset-0 bg-primary-500/10 rounded-full animate-pulse"></div>
                <Icon size={40} className="text-primary-600 dark:text-primary-400" />
            </motion.div>
            
            <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-2">
                {title}
            </h3>
            
            <p className="text-surface-600 dark:text-surface-400 max-w-md mb-8">
                {description}
            </p>
            
            {actionLabel && onAction && (
                <Button variant="primary" onClick={onAction} className="shadow-lg shadow-primary-500/25">
                    {actionLabel}
                </Button>
            )}
        </div>
    );
};

export default EmptyState;
