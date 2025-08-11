
import React from 'react';
import { ButtonType } from '../types';

interface CalculatorButtonProps {
    label: string;
    type: ButtonType;
    onClick: (label: string, type: ButtonType) => void;
    className?: string;
    isSelected?: boolean;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ label, type, onClick, className = '', isSelected = false }) => {
    const getButtonStyles = () => {
        // The "=" button is functionally a "function", but visually an "operator".
        if (label === '=') {
            return 'bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-white';
        }

        switch (type) {
            case ButtonType.Number:
                return 'bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-600 text-white';
            case ButtonType.Operator:
                return isSelected
                    ? 'bg-white text-orange-500'
                    : 'bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-white';
            case ButtonType.Function:
                return 'bg-zinc-400 hover:bg-zinc-300 active:bg-zinc-500 text-black';
            default:
                return 'bg-gray-500 hover:bg-gray-400';
        }
    };

    const baseClasses = "flex items-center text-3xl sm:text-4xl font-light rounded-full transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-gray-400";
    
    const sizeClasses = className.includes('col-span-2') 
        ? 'justify-start pl-8' // Pill shape
        : 'justify-center aspect-square'; // Circle shape

    return (
        <button
            onClick={() => onClick(label, type)}
            className={`${baseClasses} ${getButtonStyles()} ${sizeClasses} ${className}`}
        >
            {label}
        </button>
    );
};

export default CalculatorButton;
