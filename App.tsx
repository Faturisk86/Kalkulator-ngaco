// This is a standard client-side React application.
// All calculator logic is handled locally in the browser.
// No AI services or external APIs (including Gemini API) are used, making it suitable for deployment on services like Vercel.

import React, { useState } from 'react';
import CalculatorButton from './components/CalculatorButton';
import { ButtonType } from './types';

const App: React.FC = () => {
    const [displayValue, setDisplayValue] = useState<string>('0');
    const [firstOperand, setFirstOperand] = useState<number | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForSecondOperand, setWaitingForSecondOperand] = useState<boolean>(false);
    const [selectedOperator, setSelectedOperator] = useState<string | null>(null);
    const [lastOperator, setLastOperator] = useState<string | null>(null);
    const [lastOperand, setLastOperand] = useState<number | null>(null);

    const formatNumber = (num: number): string => {
        const numStr = String(num);
        if (Math.abs(num) > 999999999 || (Math.abs(num) > 0 && Math.abs(num) < 0.0000001)) {
            return num.toExponential(2);
        }
        if (numStr.length > 9) {
            if (numStr.includes('.')) {
                const [integerPart] = numStr.split('.');
                if (integerPart.length > 9) {
                    return num.toExponential(2);
                }
                const allowedDecimals = 9 - integerPart.length - 1;
                return num.toFixed(allowedDecimals);
            }
        }
        return numStr;
    };

    const performCalculation = (op1: number, op2: number, op: string): number => {
        switch (op) {
            case '+': return op1 + op2;
            case '-': return op1 - op2;
            case '×': return op1 * op2;
            case '÷': return op1 / op2;
            default: return op2;
        }
    };

    const handleButtonClick = (label: string, type: ButtonType) => {
        if (displayValue === 'i Love You') {
            if (label === 'AC' || label === 'C') {
                setDisplayValue('0');
            } else if (type === ButtonType.Number) {
                 if (label === '.') {
                    setDisplayValue('0.');
                 } else {
                    setDisplayValue(label);
                 }
            }
            return;
        }


        if (type === ButtonType.Number) {
            if (waitingForSecondOperand) {
                setDisplayValue(label);
                setWaitingForSecondOperand(false);
                setSelectedOperator(null);
            } else {
                if (displayValue.length >= 9 && displayValue !== '0') return;
                 if (label === '.') {
                     if (!displayValue.includes('.')) {
                        setDisplayValue(displayValue + '.');
                    }
                } else {
                    setDisplayValue(displayValue === '0' ? label : displayValue + label);
                }
            }
        } else if (type === ButtonType.Operator) {
            const currentValue = parseFloat(displayValue);
            if (operator && firstOperand !== null && !waitingForSecondOperand) {
                const result = performCalculation(firstOperand, currentValue, operator);
                const formattedResult = formatNumber(result);
                setDisplayValue(formattedResult);
                setFirstOperand(result);
            } else {
                setFirstOperand(currentValue);
            }
            setWaitingForSecondOperand(true);
            setOperator(label);
            setSelectedOperator(label);
        } else { // Function buttons
            const currentValue = parseFloat(displayValue);
            switch (label) {
                case 'AC':
                    setDisplayValue('0');
                    setFirstOperand(null);
                    setOperator(null);
                    setWaitingForSecondOperand(false);
                    setSelectedOperator(null);
                    setLastOperator(null);
                    setLastOperand(null);
                    break;
                case 'C':
                    setDisplayValue('0');
                    break;
                case '+/-':
                    setDisplayValue(formatNumber(currentValue * -1));
                    break;
                case '%':
                    setDisplayValue(formatNumber(currentValue / 100));
                    break;
                case '.':
                    if (!displayValue.includes('.')) {
                        setDisplayValue(displayValue + '.');
                    }
                    break;
                case '=':
                    if (operator && firstOperand !== null) {
                         // Easter Egg: 10 * 10 - 20 = i Love You
                        if (firstOperand === 100 && operator === '-' && currentValue === 20) {
                            setDisplayValue('i Love You');
                            // Reset state completely
                            setFirstOperand(null);
                            setOperator(null);
                            setWaitingForSecondOperand(false);
                            setSelectedOperator(null);
                            setLastOperator(null);
                            setLastOperand(null);
                            break;
                        }

                        const result = performCalculation(firstOperand, currentValue, operator);
                        setDisplayValue(formatNumber(result));
                        setFirstOperand(result);
                        setLastOperator(operator);
                        setLastOperand(currentValue);
                        setOperator(null);
                    } else if (lastOperator && lastOperand !== null) {
                        const result = performCalculation(currentValue, lastOperand, lastOperator);
                        setDisplayValue(formatNumber(result));
                        setFirstOperand(result);
                    }
                    setWaitingForSecondOperand(true);
                    setSelectedOperator(null);
                    break;
            }
        }
    };

    const getDisplayTextSize = () => {
        if (displayValue === 'i Love You') return 'text-7xl';
        const len = displayValue.replace('.', '').length;
        if (len > 9) return 'text-6xl';
        if (len > 8) return 'text-7xl';
        if (len > 7) return 'text-8xl';
        return 'text-9xl';
    };
    
    const clearLabel = (displayValue === '0' && firstOperand === null) ? 'AC' : 'C';

    const displayContent = displayValue === 'i Love You'
        ? 'i Love You'
        : new Intl.NumberFormat('en-US', { maximumFractionDigits: 8 }).format(parseFloat(displayValue) || 0);

    return (
        <div className="w-full h-screen bg-black flex flex-col justify-end">
            <div className="w-full max-w-sm mx-auto p-4 space-y-3">
                {/* Display */}
                <div className="text-white text-right overflow-hidden px-4 mb-2">
                    <h1 className={`font-thin transition-all duration-200 break-words ${getDisplayTextSize()}`} style={{minHeight: '1.2em'}}>
                        {displayContent}
                    </h1>
                </div>
                {/* Buttons */}
                <div className="grid grid-cols-4 gap-3">
                    <CalculatorButton label={clearLabel} type={ButtonType.Function} onClick={() => handleButtonClick(clearLabel, ButtonType.Function)} />
                    <CalculatorButton label="+/-" type={ButtonType.Function} onClick={handleButtonClick} />
                    <CalculatorButton label="%" type={ButtonType.Function} onClick={handleButtonClick} />
                    <CalculatorButton label="÷" type={ButtonType.Operator} onClick={handleButtonClick} isSelected={selectedOperator === '÷'} />
                    
                    <CalculatorButton label="7" type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="8" type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="9" type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="×" type={ButtonType.Operator} onClick={handleButtonClick} isSelected={selectedOperator === '×'} />

                    <CalculatorButton label="4" type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="5" type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="6" type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="-" type={ButtonType.Operator} onClick={handleButtonClick} isSelected={selectedOperator === '-'} />

                    <CalculatorButton label="1" type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="2" type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="3" type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="+" type={ButtonType.Operator} onClick={handleButtonClick} isSelected={selectedOperator === '+'} />

                    <CalculatorButton label="0" type={ButtonType.Number} onClick={handleButtonClick} className="col-span-2" />
                    <CalculatorButton label="." type={ButtonType.Number} onClick={handleButtonClick} />
                    <CalculatorButton label="=" type={ButtonType.Function} onClick={handleButtonClick} />
                </div>
            </div>
        </div>
    );
};

export default App;