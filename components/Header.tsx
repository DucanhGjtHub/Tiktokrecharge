// Fix: Change React import to namespace import
import * as React from 'react';
import { MenuIcon, QuestionIcon, TikTokLogoIcon } from './Icons.tsx';

// Fix: Correctly type the functional component using React.FC
const Header: React.FC = () => {
  return (
    <header className="relative flex items-center justify-center p-4 h-14">
      <div className="absolute left-4">
        <TikTokLogoIcon className="h-6 w-auto" />
      </div>
      <h1 className="text-lg font-bold text-black">Get Coins</h1>
      <div className="absolute right-4 flex items-center space-x-4">
        <MenuIcon className="w-6 h-6 text-black" />
        <QuestionIcon className="w-6 h-6 text-black" />
      </div>
    </header>
  );
};

export default Header;
