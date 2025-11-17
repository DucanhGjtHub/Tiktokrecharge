// Fix: Change React import to namespace import
import * as React from 'react';

interface ProcessingPaymentModalProps {
  isOpen: boolean;
}

// Fix: Correctly type the functional component using React.FC
const ProcessingPaymentModal: React.FC<ProcessingPaymentModalProps> = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center" role="alert" aria-live="assertive">
      <div className="bg-[#333] text-white rounded-xl p-8 text-center w-72 shadow-2xl">
        <div className="relative h-6 w-12 mx-auto mb-6">
            <span className="absolute left-0 top-0 h-6 w-6 rounded-full bg-cyan-400 opacity-90 animate-ping"></span>
            <span className="absolute right-0 top-0 h-6 w-6 rounded-full bg-[#fe2c55] opacity-90 animate-ping" style={{ animationDelay: '0.4s' }}></span>
        </div>
        <p className="font-semibold text-base leading-snug">
          Processing payment. <br /> Please do not close this page.
        </p>
      </div>
    </div>
  );
};

export default ProcessingPaymentModal;