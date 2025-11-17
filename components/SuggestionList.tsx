
import * as React from 'react';
import type { Commenter } from '../types.ts';

interface SuggestionListProps {
    users: Commenter[];
    onSelect: (username: string) => void;
}

const SuggestionList: React.FC<SuggestionListProps> = ({ users, onSelect }) => {
    if (users.length === 0) {
        return null;
    }

    return (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 z-10 max-h-60 overflow-y-auto">
            <ul className="divide-y divide-gray-100">
                {users.map(user => (
                    <li key={user.id}>
                        <button 
                            onClick={() => onSelect(user.name)}
                            className="w-full text-left p-3 flex items-center hover:bg-gray-50 transition-colors"
                        >
                            <img 
                                src={user.avatarUrl} 
                                alt={user.name} 
                                className="w-10 h-10 rounded-full mr-3"
                            />
                            <div>
                                <p className="font-semibold text-sm text-gray-800">{user.name}</p>
                                <p className="text-xs text-gray-500">ID: {user.id}</p>
                            </div>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SuggestionList;
