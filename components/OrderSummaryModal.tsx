// Fix: Change React import to namespace import
import * as React from 'react';
import type { CoinPackage } from '../types.ts';
import { ChevronLeftIcon, QuestionIcon, ShieldIcon, UserCircleIcon, CreditCardIcon, ChevronRightIcon, ChevronUpIcon, VisaIcon, MastercardIcon } from './Icons.tsx';
import AddCardView from './AddCardView.tsx';

interface OrderSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  username: string;
  selectedPackage: CoinPackage;
  onPay: () => void;
  isProcessing: boolean;
}

interface SavedCard {
    last4: string;
    brand: string;
}

// Fix: Correctly type the functional component using React.FC
const OrderSummaryModal: React.FC<OrderSummaryModalProps> = ({ isOpen, onClose, username, selectedPackage, onPay, isProcessing }) => {
  // Fix: Qualify hooks with React namespace
  const [view, setView] = React.useState<'summary' | 'addCard'>('summary');
  const [savedCard, setSavedCard] = React.useState<SavedCard | null>({ last4: '5686', brand: 'Mastercard' });
  const [selectedPayment, setSelectedPayment] = React.useState<string>('card_5686');

  if (!isOpen) return null;

  const handleCardAdded = (card: SavedCard) => {
    setSavedCard(card);
    setSelectedPayment(`card_${card.last4}`);
    setView('summary');
  }

  const handleBack = () => {
    if (view === 'addCard') {
      setView('summary');
    } else {
      onClose();
    }
  }

  const { coins, price } = selectedPackage;
  const formattedPrice = (price ?? 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex flex-col justify-end" role="dialog" aria-modal="true">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true"></div>
      <div className="bg-white rounded-t-2xl relative animate-slide-up flex flex-col max-h-[90vh]">
        <header className="relative flex-shrink-0 flex items-center justify-center p-4 h-14 border-b border-gray-200">
            <button onClick={handleBack} className="absolute left-4 p-2" aria-label="Go back">
                <ChevronLeftIcon className="w-6 h-6 text-black" />
            </button>
            <h1 className="text-lg font-bold text-black">
                {view === 'summary' ? 'Order Summary' : 'Add Credit or Debit Card'}
            </h1>
            <div className="absolute right-4">
                <QuestionIcon className="w-6 h-6 text-black" />
            </div>
        </header>

        {view === 'summary' ? (
            <>
                <main className="flex-1 overflow-y-auto">
                    <div className="bg-teal-50 text-teal-600 flex items-center justify-center text-xs py-1">
                        <ShieldIcon className="w-3 h-3 mr-1" />
                        <span>Secure payment</span>
                        <span className="ml-1 text-teal-400">{'>'}</span>
                    </div>

                    <div className="px-4 py-3 space-y-3">
                        <div className="flex justify-between items-center text-base">
                            <span className="text-gray-600">Account</span>
                            <div className="flex items-center font-medium text-gray-800">
                                <span>@{username}</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center text-base">
                            <span className="text-gray-600">Buy {coins?.toLocaleString('en-US')} Coins</span>
                            <span className="font-medium text-gray-800">{formattedPrice}</span>
                        </div>
                    </div>

                    <div className="h-2 bg-gray-100"></div>

                    <div className="px-4 py-3">
                        <h2 className="font-semibold text-base mb-3">Payment method</h2>
                        <div className="space-y-2">
                             {savedCard ? (
                                <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                                    <div className="flex items-center">
                                        <div className="flex flex-col items-center mr-4 w-12">
                                            {savedCard.brand === 'Mastercard' ? (
                                              <MastercardIcon className="h-6 w-auto" />
                                            ) : (
                                              <VisaIcon className="h-6 w-auto" />
                                            )}
                                            <span className="text-xs text-gray-500 mt-1">{savedCard.brand}</span>
                                        </div>
                                        <span className="font-medium text-black">**** **** **** {savedCard.last4}</span>
                                    </div>
                                    <input type="radio" name="payment" value={`card_${savedCard.last4}`} checked={selectedPayment === `card_${savedCard.last4}`} onChange={(e) => setSelectedPayment(e.target.value)} className="form-radio h-5 w-5 text-[#fe2c55] border-gray-300 focus:ring-[#fe2c55]" />
                                </div>
                            ) : (
                                <button onClick={() => setView('addCard')} className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 text-left">
                                    <div className="flex items-center">
                                        <CreditCardIcon className="w-6 h-6 text-gray-600 mr-3" />
                                        <span className="font-medium">Add Credit or Debit Card</span>
                                    </div>
                                    <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                                </button>
                            )}
                            <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                                <div className="flex items-center">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg" alt="Apple Pay" className="h-6 mr-3" />
                                    <span className="font-medium">Apple Pay</span>
                                </div>
                                <input type="radio" name="payment" value="applepay" checked={selectedPayment === 'applepay'} onChange={(e) => setSelectedPayment(e.target.value)} className="form-radio h-5 w-5 text-[#fe2c55] border-gray-300 focus:ring-[#fe2c55]" />
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                                <div className="flex items-center">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-5 mr-3" />
                                    <span className="font-medium">PayPal</span>
                                </div>
                                <input type="radio" name="payment" value="paypal" checked={selectedPayment === 'paypal'} onChange={(e) => setSelectedPayment(e.target.value)} className="form-radio h-5 w-5 text-[#fe2c55] border-gray-300 focus:ring-[#fe2c55]" />
                            </div>
                        </div>
                    </div>
                </main>

                <footer className="bg-white border-t border-gray-200 flex-shrink-0">
                    <div className="px-4 pt-3 pb-4">
                        <p className="text-xs text-gray-500 text-center mb-3">
                            By tapping 'Pay now', you agree to our <a href="#" className="font-semibold text-gray-700">Virtual Items Policy</a> and acknowledge...
                            <ChevronUpIcon className="w-4 h-4 inline-block ml-1" />
                        </p>
                        <div className="flex justify-between items-center mb-3 text-lg">
                            <span className="font-bold">Total</span>
                            <span className="font-bold text-black">{formattedPrice}</span>
                        </div>
                        <button 
                            onClick={onPay}
                            disabled={isProcessing}
                            className="w-full text-white font-bold py-3.5 rounded-lg flex items-center justify-center text-lg transition-colors bg-[#fe2c55] active:bg-[#e41b41] disabled:bg-[#fe2c55]/80"
                        >
                            {isProcessing ? (
                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                            ) : (
                                <>
                                    <ShieldIcon className="w-6 h-6 mr-2" />
                                    <span>Pay now</span>
                                </>
                            )}
                        </button>
                    </div>
                </footer>
            </>
        ) : (
            <AddCardView onCardAdded={handleCardAdded} />
        )}
      </div>
       <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        .form-radio {
            -webkit-appearance: none;
            appearance: none;
            background-color: #fff;
            margin: 0;
            font: inherit;
            color: currentColor;
            width: 1.25em;
            height: 1.25em;
            border: 0.15em solid currentColor;
            border-radius: 50%;
            transform: translateY(-0.075em);
            display: grid;
            place-content: center;
        }
        .form-radio::before {
            content: "";
            width: 0.65em;
            height: 0.65em;
            border-radius: 50%;
            transform: scale(0);
            transition: 120ms transform ease-in-out;
            box-shadow: inset 1em 1em #fe2c55;
            background-color: #fe2c55;
        }
        .form-radio:checked::before {
            transform: scale(1);
        }
      `}</style>
    </div>
  );
};
export default OrderSummaryModal;