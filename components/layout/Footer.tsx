// FIX: Implemented Footer component.
import React from 'react';
import { useTranslations } from '../../hooks/useTranslations';

const Footer: React.FC = () => {
    const t = useTranslations();

    return (
        <footer className="bg-gray-100 dark:bg-brand-dark shadow-inner mt-auto">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-gray-500 dark:text-gray-400">
                <p>{t('footerText')}</p>
            </div>
        </footer>
    );
};

export default Footer;