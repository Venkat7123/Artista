import React, { useState } from 'react';
import { useTranslations } from '../../hooks/useTranslations';
import { useLanguage } from '../../contexts/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../../constants';
import ThemeToggle from './ThemeToggle';
import { LanguageCode } from '../../types';

const Navbar: React.FC = () => {
    const t = useTranslations();
    const { language, setLanguage } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setLanguage(e.target.value as LanguageCode);
    };

    return (
        <nav className="bg-white/80 dark:bg-brand-dark/80 backdrop-blur-sm shadow-md sticky top-0 z-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo/Brand */}
                    <div className="flex-shrink-0">
                        <a href="/" className="text-2xl font-bold text-brand-primary">Artista</a>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex md:items-center md:space-x-8">
                        <a href="#about" className="text-gray-600 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors">{t('about')}</a>
                        <a href="#features" className="text-gray-600 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors">{t('features')}</a>
                    </div>

                    {/* Right side controls */}
                    <div className="hidden md:flex items-center space-x-4">
                        <div className="relative flex items-center border border-gray-300 dark:border-gray-600 rounded-full transition-colors duration-200 hover:border-brand-primary dark:hover:border-brand-secondary group">
                             <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 pl-3 pointer-events-none group-hover:text-brand-primary dark:group-hover:text-brand-secondary transition-colors">language</span>
                            <select
                                value={language}
                                onChange={handleLanguageChange}
                                className="bg-transparent text-gray-600 dark:text-gray-300 py-2 pl-2 pr-8 focus:outline-none focus:ring-0 border-none cursor-pointer appearance-none group-hover:text-brand-primary dark:group-hover:text-brand-secondary transition-colors"
                                aria-label="Language selector"
                            >
                                {SUPPORTED_LANGUAGES.map(lang => (
                                    <option key={lang.code} value={lang.code} className="dark:bg-gray-800 text-gray-800 dark:text-gray-200">
                                        {lang.name}
                                    </option>
                                ))}
                            </select>
                             <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 pointer-events-none group-hover:text-brand-primary dark:group-hover:text-brand-secondary transition-colors">
                                expand_more
                            </span>
                        </div>
                        <ThemeToggle />
                        <button className="px-4 py-2 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 transition-transform hover:scale-105 shadow-sm">
                            {t('login')}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                         <ThemeToggle />
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-brand-primary">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden px-4 pt-2 pb-4 space-y-2">
                    <a href="#about" className="block text-gray-600 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors py-2">{t('about')}</a>
                    <a href="#features" className="block text-gray-600 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors py-2">{t('features')}</a>
                     <div className="flex items-center w-full bg-gray-100 dark:bg-gray-700 rounded-md p-2">
                        <span className="material-symbols-outlined text-gray-600 dark:text-gray-300 mr-2">language</span>
                        <select
                            value={language}
                            onChange={handleLanguageChange}
                            className="w-full bg-transparent text-gray-600 dark:text-gray-300 focus:outline-none"
                            aria-label="Language selector"
                        >
                            {SUPPORTED_LANGUAGES.map(lang => (
                                <option key={lang.code} value={lang.code} className="dark:bg-gray-800">
                                    {lang.name}
                                </option>
                            ))}
                        </select>
                     </div>
                    <button className="w-full mt-2 px-4 py-2 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 shadow-sm">
                        {t('login')}
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;