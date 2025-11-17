// Fix: Change React import to namespace import
import * as React from 'react';
import { ChevronLeftIcon, QuestionIcon, ShieldIcon, ChevronRightIcon, CoinIcon, BackspaceIcon } from './Icons.tsx';

interface CustomCoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  value: string;
  onValueChange: (value: string) => void;
  onRecharge: () => void;
}

// Fix: Correctly type the functional component and its children prop
// Fix: Made children prop optional to accommodate faulty JSX type inference in this environment.
const KeypadButton: React.FC<{ onClick: () => void; children?: React.ReactNode; className?: string }> = ({ onClick, children, className = '' }) => (
  <button onClick={onClick} className={`bg-gray-200/60 rounded-lg flex items-center justify-center h-12 text-2xl font-medium text-black active:bg-gray-300 transition-colors ${className}`}>
    {children}
  </button>
);

// Fix: Correctly type the functional component using React.FC
const CustomCoinModal: React.FC<CustomCoinModalProps> = ({ isOpen, onClose, value, onValueChange, onRecharge }) => {
  if (!isOpen) return null;

  const handleKeyPress = (key: string) => {
    if (key === 'backspace') {
      onValueChange(value.slice(0, -1));
    } else {
      const newValue = value + key;
      // Prevent exceeding the maximum value
      if (BigInt(newValue) <= 2500000) {
        onValueChange(newValue);
      }
    }
  };

  const amount = parseInt(value, 10);
  const price = !isNaN(amount) ? amount * 0.0106 : 0;
  const isValidAmount = !isNaN(amount) && amount >= 30 && amount <= 2500000;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex flex-col justify-end" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      ></div>
      <div className="bg-gray-100 rounded-t-2xl relative animate-slide-up">
        <header className="relative flex items-center justify-center p-4 h-14 border-b border-gray-200">
            <button onClick={onClose} className="absolute left-4 p-2" aria-label="Close custom amount input">
                <ChevronLeftIcon className="w-6 h-6 text-black" />
            </button>
            <h1 className="text-lg font-bold text-black">Custom</h1>
            <div className="absolute right-4">
                <QuestionIcon className="w-6 h-6 text-black" />
            </div>
        </header>

        <main className="p-4">
            <p className="font-semibold text-gray-700">Coin Amount</p>
            <div className="mt-2 flex items-center border-b-2 border-[#fe2c55] pb-2">
                <CoinIcon className="w-6 h-6 mr-2 flex-shrink-0" />
                <div className="text-2xl font-bold text-black flex-1 min-w-0 break-all">
                    {value ? parseInt(value).toLocaleString('en-US') : <span className="text-gray-400 font-normal">30 - 2,500,000</span>}
                </div>
            </div>

            {/* Fix: Unrolled loops to avoid passing 'key' prop, which caused type errors in this environment. */}
            <div className="grid grid-cols-4 gap-3 mt-6">
                <KeypadButton onClick={() => handleKeyPress('1')}>1</KeypadButton>
                <KeypadButton onClick={() => handleKeyPress('2')}>2</KeypadButton>
                <KeypadButton onClick={() => handleKeyPress('3')}>3</KeypadButton>
                <KeypadButton onClick={() => handleKeyPress('backspace')}><BackspaceIcon className="w-7 h-7" /></KeypadButton>

                <KeypadButton onClick={() => handleKeyPress('4')}>4</KeypadButton>
                <KeypadButton onClick={() => handleKeyPress('5')}>5</KeypadButton>
                <KeypadButton onClick={() => handleKeyPress('6')}>6</KeypadButton>
                <KeypadButton onClick={() => handleKeyPress('000')}>000</KeypadButton>
                
                <KeypadButton onClick={() => handleKeyPress('7')}>7</KeypadButton>
                <KeypadButton onClick={() => handleKeyPress('8')}>8</KeypadButton>
                <KeypadButton onClick={() => handleKeyPress('9')}>9</KeypadButton>
                <KeypadButton onClick={() => handleKeyPress('0')}>0</KeypadButton>
            </div>
        </main>

        <footer className="bg-white border-t border-gray-200">
            <div className="px-4 pt-3 pb-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Special offer</span>
                    <div className="flex items-center text-sm text-[#fe2c55] font-semibold cursor-default">
                        Unlock 5% cash back
                        <ChevronRightIcon className="w-4 h-4 ml-1" />
                    </div>
                </div>
                <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-lg text-black">{price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</span>
                </div>
                <button 
                    onClick={onRecharge}
                    disabled={!isValidAmount}
                    className="w-full text-white font-bold py-3.5 rounded-lg flex items-center justify-center text-lg transition-colors disabled:bg-[#fe2c55]/60 bg-[#fe2c55]"
                >
                    <ShieldIcon className="w-6 h-6 mr-2" />
                    <span>Recharge</span>
                </button>
            </div>
        </footer>
      </div>
       <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};
export default CustomCoinModal;