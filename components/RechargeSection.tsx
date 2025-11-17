// Fix: Change React import to namespace import
import * as React from 'react';
import type { CoinPackage } from '../types.ts';
import { InfoIcon, CoinIcon } from './Icons.tsx';

interface RechargeSectionProps {
  packages: CoinPackage[];
  selectedPackageId: number;
  onSelectPackage: (id: number) => void;
  onCustomClick: () => void;
}

// Fix: Correctly type the functional component using React.FC
const RechargeSection: React.FC<RechargeSectionProps> = ({ packages, selectedPackageId, onSelectPackage, onCustomClick }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <p className="text-[#fe2c55] text-sm flex items-center">
        Save around 35% with lower third-party service fee.
        <InfoIcon className="w-4 h-4 ml-2 text-gray-400" />
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
        {packages.map((pkg) => {
          const isSelected = pkg.id === selectedPackageId;
          return (
            <button
              key={pkg.id}
              onClick={() => {
                onSelectPackage(pkg.id);
                if (pkg.isCustom) {
                  onCustomClick();
                }
              }}
              className={`p-2 rounded-lg text-center transition-all duration-200 ${
                isSelected
                  ? 'border-2 border-[#fe2c55] bg-[#fe2c55]/10'
                  : 'bg-gray-100 border-2 border-transparent'
              }`}
            >
              {pkg.isCustom ? (
                <span className="font-bold text-xs h-full flex items-center justify-center py-2.5 text-black">Custom</span>
              ) : (
                <>
                  <div className="flex items-center justify-center mb-0.5">
                    <CoinIcon className="w-4 h-4 mr-1" />
                    <b className="font-bold text-lg text-black">{pkg.coins?.toLocaleString('en-US')}</b>
                  </div>
                  <span className="text-gray-700 text-xs font-semibold">
                    {pkg.price?.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default RechargeSection;