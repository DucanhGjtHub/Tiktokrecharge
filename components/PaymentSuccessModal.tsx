// Fix: Change React import to namespace import
import * as React from 'react';
import { CheckCircleIcon } from './Icons.tsx';

interface PaymentSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactionDetails: {
    coins: number;
    username: string;
    isGift: boolean;
  } | null;
}

// Fix: Correctly type the functional component using React.FC
const PaymentSuccessModal: React.FC<PaymentSuccessModalProps> = ({ isOpen, transactionDetails }) => {
  if (!isOpen || !transactionDetails) return null;

  const displayUsername = transactionDetails.isGift
    ? `@${transactionDetails.username}`
    : transactionDetails.username;

  return (
    <div className="fixed inset-0 bg-black/30 z-[100] flex items-center justify-center p-4" role="alert" aria-live="assertive">
      <div className="bg-white rounded-2xl p-8 pt-10 text-center w-full max-w-sm shadow-2xl animate-fade-in">
        <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-5" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment completed</h2>
        <p className="text-gray-600 text-base">
          You have loaded {transactionDetails.coins.toLocaleString('en-US')} Coins for{' '}
          <span className="font-semibold">{displayUsername}</span>. You can use Coins to send Virtual Gifts.
          <br /><br />
          Coins will be updated in the next 24 hours.
        </p>
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
            animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default PaymentSuccessModal;