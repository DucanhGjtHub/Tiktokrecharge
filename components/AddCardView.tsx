// Fix: Change React import to namespace import
import * as React from 'react';
import { ShieldIcon } from './Icons.tsx';

interface SavedCard {
    last4: string;
    brand: string;
}

interface AddCardViewProps {
    onCardAdded: (card: SavedCard) => void;
}

// Fix: Correctly type the functional component using React.FC and the event parameter using React.ChangeEvent
const InputField: React.FC<{ id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string, type?: string, maxLength?: number, pattern?: string }> = 
({ id, label, ...props }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input 
            id={id}
            className="w-full px-3 py-2.5 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fe2c55]/50 focus:border-[#fe2c55] transition-colors text-black"
            {...props}
        />
    </div>
);

// Fix: Correctly type the functional component using React.FC
const AddCardView: React.FC<AddCardViewProps> = ({ onCardAdded }) => {
    // Fix: Qualify hooks with React namespace
    const [cardNumber, setCardNumber] = React.useState('');
    const [expiry, setExpiry] = React.useState('');
    const [cvv, setCvv] = React.useState('');
    const [name, setName] = React.useState('');

    const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, '').slice(0, 16);
        setCardNumber(value.replace(/(\d{4})/g, '$1 ').trim());
    };

    const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, '').slice(0, 4);
        if (value.length > 2) {
            value = value.slice(0, 2) + '/' + value.slice(2);
        }
        setExpiry(value);
    };

    const isFormValid = React.useMemo(() => {
        const rawCardNumber = cardNumber.replace(/\s/g, '');
        return rawCardNumber.length >= 13 && rawCardNumber.length <= 16 &&
               expiry.match(/^\d{2}\/\d{2}$/) &&
               cvv.length >= 3 && cvv.length <= 4 &&
               name.trim().length > 2;
    }, [cardNumber, expiry, cvv, name]);

    const handleAddCard = () => {
        if (!isFormValid) return;
        
        const last4 = cardNumber.replace(/\s/g, '').slice(-4);
        onCardAdded({ last4: last4, brand: 'Visa' }); // Assuming Visa for simplicity
    }

    return (
        <>
            <main className="flex-1 overflow-y-auto p-4">
                <p className="text-sm text-gray-600 mb-6 text-center">
                    Securely add a new card for faster checkouts. Your payment information is encrypted and stored safely.
                </p>
                <div className="space-y-4">
                    <InputField
                        id="card-number"
                        label="Card Number"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        placeholder="0000 0000 0000 0000"
                        type="tel"
                        maxLength={19}
                    />
                    <div className="grid grid-cols-2 gap-4">
                         <InputField
                            id="expiry-date"
                            label="Expiration Date"
                            value={expiry}
                            onChange={handleExpiryChange}
                            placeholder="MM/YY"
                            type="tel"
                            maxLength={5}
                        />
                         <InputField
                            id="cvv"
                            label="CVV"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                            placeholder="123"
                            type="tel"
                            maxLength={4}
                        />
                    </div>
                     <InputField
                        id="card-name"
                        label="Cardholder Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        type="text"
                    />
                </div>
            </main>
            <footer className="bg-white border-t border-gray-200 flex-shrink-0">
                <div className="p-4">
                    <button 
                        onClick={handleAddCard}
                        disabled={!isFormValid}
                        className="w-full text-white font-bold py-3.5 rounded-lg flex items-center justify-center text-lg transition-colors disabled:bg-[#fe2c55]/60 bg-[#fe2c55] active:bg-[#e41b41]"
                    >
                        <ShieldIcon className="w-6 h-6 mr-2" />
                        <span>Add Card</span>
                    </button>
                </div>
            </footer>
        </>
    );
};

export default AddCardView;