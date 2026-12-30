import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="h-10 w-10 border border-header-border bg-header-bg shadow-sm hover:border-primary/30 hover:bg-surface-hover rounded-xl transition-all duration-300 group flex items-center justify-center overflow-hidden relative"
            aria-label="Toggle theme"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            <div className={`transition-all duration-500 transform ${theme === 'dark' ? 'translate-y-12 opacity-0' : 'translate-y-0 opacity-100'}`}>
                <Sun className="text-header-text/60 group-hover:text-primary transition-colors h-5 w-5" />
            </div>
            <div className={`absolute transition-all duration-500 transform ${theme === 'light' ? '-translate-y-12 opacity-0' : 'translate-y-0 opacity-100'}`}>
                <Moon className="text-header-text/60 group-hover:text-primary transition-colors h-5 w-5" />
            </div>
        </button>
    );
};

export default ThemeToggle;
