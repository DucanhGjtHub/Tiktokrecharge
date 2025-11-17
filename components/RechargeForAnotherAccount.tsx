
// Fix: Change React import to namespace import
import * as React from 'react';
import type { Commenter } from '../types.ts';
import SuggestionList from './SuggestionList.tsx';

interface RechargeForAnotherAccountProps {
  username: string;
  onUsernameChange: (username: string) => void;
  onInputClick: () => void;
  commenters: Commenter[];
  isSuggestionListVisible: boolean;
  onUserSelect: (username: string) => void;
}

// Fix: Correctly type the functional component using React.FC
const RechargeForAnotherAccount: React.FC<RechargeForAnotherAccountProps> = ({ 
  username, 
  onUsernameChange,
  onInputClick,
  commenters,
  isSuggestionListVisible,
  onUserSelect,
}) => {
  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const value = event.target.value.trim();
    if (value && !value.startsWith('@')) {
      onUsernameChange(`@${value}`);
    } else {
      onUsernameChange(value);
    }
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 relative">
      <label htmlFor="username-input" className="font-bold text-sm text-gray-800">
        Recharge for
      </label>
      <div className="mt-1.5">
        <input
          id="username-input"
          type="text"
          value={username}
          onChange={(e) => onUsernameChange(e.target.value)}
          onFocus={onInputClick}
          onBlur={handleBlur}
          placeholder="Enter username"
          className="w-full px-2 py-1.5 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fe2c55]/50 focus:border-[#fe2c55] transition-colors text-black text-sm"
          aria-label="Username for recharge"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
        />
      </div>
      {isSuggestionListVisible && (
        <SuggestionList 
          users={commenters}
          onSelect={onUserSelect}
        />
      )}
    </div>
  );
};

export default RechargeForAnotherAccount;
