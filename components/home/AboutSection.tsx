// FIX: Implemented AboutSection component.
import React from 'react';
import { useTranslations } from '../../hooks/useTranslations';

const AboutSection: React.FC = () => {
    const t = useTranslations();

    return (
        <section id="about" className="py-16 bg-gray-100 dark:bg-gray-800 animate-on-scroll">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-dark dark:text-white mb-4">
                    {t('aboutTitle')}
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                    {t('aboutText')}
                </p>
            </div>
        </section>
    );
};

export default AboutSection;