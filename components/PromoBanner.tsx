// Fix: Change React import to namespace import
import * as React from 'react';
import { ChevronRightIcon } from './Icons.tsx';

// Fix: Correctly type the functional component using React.FC
const PromoBanner: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between">
      <div className="flex items-center">
        <img 
          src="https://sf16-sg.tiktokcdn.com/obj/eden-sg/lm_alsshd_rvarpa/ljhwZthlaukjlkulzlp/referral/icon_invite_rewards.png" 
          alt="Explore new feature" 
          className="w-14 mr-4 flex-shrink-0" 
        />
        <p className="text-gray-600">Explore this new feature now!</p>
      </div>
      <ChevronRightIcon className="w-5 h-5 text-gray-400" />
    </div>
  );
};

export default PromoBanner;