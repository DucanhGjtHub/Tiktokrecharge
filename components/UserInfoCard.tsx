// Fix: Change React import to namespace import
import * as React from 'react';
import { ShieldIcon, CoinIcon, CopyIcon, ChevronDownIcon } from './Icons.tsx';

interface UserInfoCardProps {
  username: string;
  onUsernameChange: (name: string) => void;
  coinBalance: number;
  onCoinBalanceChange: (balance: number) => void;
  avatarUrl: string | null;
  onAvatarChange: (url: string | null) => void;
}

// Fix: Correctly type the functional component using React.FC
const UserInfoCard: React.FC<UserInfoCardProps> = ({ 
  username, 
  onUsernameChange, 
  coinBalance, 
  onCoinBalanceChange,
  avatarUrl,
  onAvatarChange
}) => {
  // Fix: Qualify hooks with React namespace
  const [isEditingUsername, setIsEditingUsername] = React.useState(false);
  const [isEditingCoins, setIsEditingCoins] = React.useState(false);
  const [tempUsername, setTempUsername] = React.useState(username);
  const [tempCoinBalance, setTempCoinBalance] = React.useState(coinBalance.toString());

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleUsernameBlur = () => {
    onUsernameChange(tempUsername);
    setIsEditingUsername(false);
  };

  // Fix: Correctly type the event parameter using React.KeyboardEvent
  const handleUsernameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleUsernameBlur();
    }
  };
  
  const handleCoinBalanceBlur = () => {
    const newBalance = parseInt(tempCoinBalance, 10);
    if (!isNaN(newBalance)) {
      onCoinBalanceChange(newBalance);
    }
    setIsEditingCoins(false);
  };

  // Fix: Correctly type the event parameter using React.KeyboardEvent
  const handleCoinBalanceKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCoinBalanceBlur();
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };
  
  // Fix: Correctly type the event parameter using React.ChangeEvent
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onAvatarChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const avatarStyle = avatarUrl ? { backgroundImage: `url(${avatarUrl})` } : {};


  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="bg-teal-50 text-teal-600 flex items-center justify-center text-xs py-0.5">
        <ShieldIcon className="w-3 h-3 mr-1" />
        <span>Secure payment</span>
        <span className="ml-1 text-teal-400">{'>'}</span>
      </div>
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center">
          <div 
            className="w-10 h-10 bg-gray-200 rounded-full mr-3 cursor-pointer bg-cover bg-center"
            style={avatarStyle}
            onClick={handleAvatarClick}
            role="button"
            aria-label="Change avatar"
            tabIndex={0}
          ></div>
           <input 
             type="file" 
             ref={fileInputRef} 
             onChange={handleAvatarChange} 
             accept="image/*"
             className="hidden"
          />
          <div>
            {isEditingUsername ? (
              <input
                type="text"
                value={tempUsername}
                onChange={(e) => setTempUsername(e.target.value)}
                onBlur={handleUsernameBlur}
                onKeyDown={handleUsernameKeyDown}
                autoFocus
                className="font-semibold text-sm bg-gray-100 border border-gray-300 rounded px-1 text-black"
              />
            ) : (
              <p 
                className="font-semibold text-sm cursor-pointer text-black" 
                onClick={() => {
                  setTempUsername(username);
                  setIsEditingUsername(true);
                }}
              >
                {username}
              </p>
            )}
            <div className="flex items-center text-sm text-gray-500 mt-0.5">
              <CoinIcon className="w-4 h-4 mr-1" />
              {isEditingCoins ? (
                <input
                  type="number"
                  value={tempCoinBalance}
                  onChange={(e) => setTempCoinBalance(e.target.value)}
                  onBlur={handleCoinBalanceBlur}
                  onKeyDown={handleCoinBalanceKeyDown}
                  autoFocus
                  className="text-gray-800 bg-gray-100 border border-gray-300 rounded px-1 w-24 text-sm"
                />
              ) : (
                <span 
                  className="text-gray-800 cursor-pointer"
                  onClick={() => {
                    setTempCoinBalance(coinBalance.toString());
                    setIsEditingCoins(true);
                  }}
                >
                  {coinBalance.toLocaleString('en-US')}
                </span>
              )}
            </div>
          </div>
        </div>
        <ChevronDownIcon className="w-4 h-4 text-gray-400" />
      </div>
    </div>
  );
};

export default UserInfoCard;