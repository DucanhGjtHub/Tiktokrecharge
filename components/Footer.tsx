// Fix: Change React import to namespace import
import * as React from 'react';
import { ShieldIcon, ChevronRightIcon } from './Icons.tsx';

// Fix: Correctly type the functional component using React.FC
const PaymentIcons: React.FC = () => (
    <div className="flex items-center space-x-3 overflow-x-auto py-1">
        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
        <img src="https://lf16-co.g-p-static.com/obj/pipo-sgcompliance/sky/mastercard_light_5865fd.png" alt="MasterCard" className="h-4" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg" alt="American Express" className="h-4" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/40/JCB_logo.svg" alt="JCB" className="h-4" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg" alt="Apple Pay" className="h-4" />
    </div>
);


interface FooterProps {
    purchasePrice: number;
    onPurchaseClick: () => void;
}

// Fix: Correctly type the functional component using React.FC
const Footer: React.FC<FooterProps> = ({ purchasePrice, onPurchaseClick }) => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 shadow-upper">
      <div className="px-4 pt-3 pb-4">
        <div className="flex justify-between items-center mb-2">
            <span className="text-base text-gray-600">Special offer</span>
            <div className="flex items-center text-base text-[#fe2c55] font-semibold cursor-default">
                Unlock 5% cash back
                <ChevronRightIcon className="w-5 h-5 ml-1.5" />
            </div>
        </div>
        <div className="mb-3">
            <PaymentIcons />
        </div>
        <button 
          onClick={onPurchaseClick}
          className="w-full bg-[#fe2c55] text-white font-bold py-3 rounded-lg flex items-center justify-center text-lg active:bg-[#e41b41] transition-colors"
        >
          <ShieldIcon className="w-6 h-6 mr-2" />
          <span>Buy for {purchasePrice.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</span>
        </button>
      </div>
      <style>{`
        .shadow-upper {
          box-shadow: 0 -4px 6px -1px rgb(0 0 0 / 0.1), 0 -2px 4px -2px rgb(0 0 0 / 0.1);
        }
      `}</style>
    </footer>
  );
};

export default Footer;