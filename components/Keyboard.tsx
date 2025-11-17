// Fix: Change React import to namespace import
import * as React from 'react';
import { BackspaceIcon, ChevronUpIcon } from './Icons.tsx';

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
  onClose: () => void;
}

interface KeyProps {
  // FIX: The 'key' prop is added to satisfy TypeScript for list rendering due to the project's simplified React type definitions. React uses this prop for reconciliation and does not pass it to the component.
  key?: any;
  onClick: () => void;
  children?: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

// Fix: Correctly type the functional component using React.FC. This aligns with project conventions and is necessary for React to handle special props like `key` correctly during list rendering.
const Key: React.FC<KeyProps> = ({
  onClick,
  children,
  className = '',
  ariaLabel,
}) => (
  <button
    onClick={onClick}
    aria-label={ariaLabel}
    className={`h-11 rounded-md shadow-sm active:bg-gray-400/50 flex items-center justify-center font-light text-2xl transition-colors ${className}`}
  >
    {children}
  </button>
);


// Fix: Correctly type the functional component using React.FC
const Keyboard: React.FC<KeyboardProps> = ({ onKeyPress, onBackspace, onClose }) => {
  const [isShift, setIsShift] = React.useState(true); // Start with shift on
  const [view, setView] = React.useState<'letters' | 'symbols'>('letters');

  const handleKeyClick = (key: string) => {
    onKeyPress(isShift && view === 'letters' ? key.toUpperCase() : key.toLowerCase());
    if (isShift) {
      setIsShift(false);
    }
  };
  
  const handleSymbolClick = (symbol: string) => {
    onKeyPress(symbol);
  };

  const letterKeys = {
      row1: ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
      row2: ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
      row3: ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
  };
  
  const symbolKeys = {
      row1: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
      row2: ['-', '/', ':', ';', '(', ')', '$', '&', '@', '"'],
      row3: ['.', ',', '?', '!', "'"],
  };

  const renderLetterRow = (keys: string[]) => keys.map(key => (
    <Key key={key} onClick={() => handleKeyClick(key)} className="bg-white/95 text-black flex-1">
      {isShift ? key : key.toLowerCase()}
    </Key>
  ));
  
  const renderSymbolRow = (keys: string[]) => keys.map(key => (
    <Key key={key} onClick={() => handleSymbolClick(key)} className="bg-white/95 text-black flex-1">
      {key}
    </Key>
  ));

  const CommonBottomRow = ({ isSymbols }: { isSymbols: boolean }) => (
    <div className="flex gap-[6px]">
        <Key onClick={() => setView(isSymbols ? 'letters' : 'symbols')} className="bg-[#AAB2BD]/90 flex-[1.5] text-base">
            {isSymbols ? 'ABC' : '123'}
        </Key>
        <Key onClick={() => {}} className="bg-[#AAB2BD]/90 flex-[1.5]">😊</Key>
        <Key onClick={() => handleKeyClick(' ')} className="bg-white/95 flex-[6.5] text-base font-normal">space</Key>
        <Key onClick={onClose} className="bg-[#AAB2BD]/90 flex-[2.5] text-base font-semibold">
            return
        </Key>
    </div>
  );

  return (
    <div
      className="fixed inset-x-0 bottom-6 max-w-md mx-auto z-50 animate-slide-up-keyboard"
      onClick={(e) => e.stopPropagation()}
    >
        <div className="bg-[#B6BCC3]/80 backdrop-blur-lg pt-1 pb-2 px-1">
            <div className="h-9 flex items-center justify-end px-2">
                 <button onClick={onClose} className="text-[#007AFF] font-normal text-base">Done</button>
            </div>
            
            {view === 'letters' ? (
                <div className="space-y-[6px] text-black">
                    <div className="flex gap-[6px]">{renderLetterRow(letterKeys.row1)}</div>
                    <div className="flex gap-[6px] px-[5%]">{renderLetterRow(letterKeys.row2)}</div>
                    <div className="flex gap-[6px] items-center">
                        <Key onClick={() => setIsShift(!isShift)} ariaLabel="shift" className={`flex-[1.5] ${isShift ? 'bg-white/95' : 'bg-[#AAB2BD]/90'}`}>
                            <ChevronUpIcon className={`w-5 h-5 transition-colors text-black`} />
                        </Key>
                        <div className="flex gap-[6px] flex-[8]">
                            {renderLetterRow(letterKeys.row3)}
                        </div>
                        <Key onClick={onBackspace} ariaLabel="backspace" className="bg-[#AAB2BD]/90 flex-[1.5]">
                            <BackspaceIcon className="w-6 h-6" />
                        </Key>
                    </div>
                    <CommonBottomRow isSymbols={false} />
                </div>
            ) : (
                 <div className="space-y-[6px] text-black">
                    <div className="flex gap-[6px]">{renderSymbolRow(symbolKeys.row1)}</div>
                    <div className="flex gap-[6px]">{renderSymbolRow(symbolKeys.row2)}</div>
                    <div className="flex gap-[6px] items-center">
                        <Key onClick={() => { /* Second symbol page - not implemented */ }} ariaLabel="more symbols" className={`flex-[1.5] bg-[#AAB2BD]/90 text-base`}>
                           #+=
                        </Key>
                        <div className="flex gap-[6px] flex-[8]">
                           {symbolKeys.row3.map(key => (
                                <Key key={key} onClick={() => handleSymbolClick(key)} className="bg-white/95 text-black flex-1">
                                    {key}
                                </Key>
                            ))}
                        </div>
                        <Key onClick={onBackspace} ariaLabel="backspace" className="bg-[#AAB2BD]/90 flex-[1.5]">
                            <BackspaceIcon className="w-6 h-6" />
                        </Key>
                    </div>
                    <CommonBottomRow isSymbols={true} />
                </div>
            )}
        </div>
      <style>{`
        @keyframes slide-up-keyboard {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up-keyboard {
          animation: slide-up-keyboard 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
      `}</style>
    </div>
  );
};

export default Keyboard;
