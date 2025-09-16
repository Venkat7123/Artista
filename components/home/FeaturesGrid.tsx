

// FIX: Implemented FeaturesGrid component.
import React from 'react';
import { useTranslations } from '../../hooks/useTranslations';
import * as Icons from '../common/FeatureIcons';

// A helper type to extract translation keys
// FIX: Corrected the type to get the first parameter of the translation function.
type TranslationKeys = Parameters<ReturnType<typeof useTranslations>>[0];

interface Feature {
    icon: React.ComponentType;
    titleKey: TranslationKeys;
    descKey: TranslationKeys;
}

const buyerFeatures: Feature[] = [
    { icon: Icons.SearchIcon, titleKey: 'smartSearch', descKey: 'smartSearchDesc' },
    { icon: Icons.ShoppingBagIcon, titleKey: 'socialShopping', descKey: 'socialShoppingDesc' },
    { icon: Icons.TrendIcon, titleKey: 'trendAnalyzer', descKey: 'trendAnalyzerDesc' },
    { icon: Icons.DirectChatIcon, titleKey: 'directChat', descKey: 'directChatDesc' },
    { icon: Icons.WishlistIcon, titleKey: 'wishlistCart', descKey: 'wishlistCartDesc' },
    { icon: Icons.SecureCheckoutIcon, titleKey: 'secureCheckout', descKey: 'secureCheckoutDesc' },
];

const sellerFeatures: Feature[] = [
    { icon: Icons.AIToolsIcon, titleKey: 'aiTools', descKey: 'aiToolsDesc' },
    { icon: Icons.SocialPostIcon, titleKey: 'socialPostCreation', descKey: 'socialPostCreationDesc' },
    { icon: Icons.AIChatbotIcon, titleKey: 'aiChatbot', descKey: 'aiChatbotDesc' },
    { icon: Icons.TrendAnalyticsIcon, titleKey: 'trendAnalytics', descKey: 'trendAnalyticsDesc' },
    { icon: Icons.CustomerChatIcon, titleKey: 'directCustomerChat', descKey: 'directCustomerChatDesc' },
    { icon: Icons.ProfessionalDashboardIcon, titleKey: 'professionalDashboard', descKey: 'professionalDashboardDesc' },
];

const platformFeatures: Feature[] = [
    { icon: Icons.MultiLanguageIcon, titleKey: 'multiLanguage', descKey: 'multiLanguageDesc' },
    { icon: Icons.RealTimeTranslationIcon, titleKey: 'realTimeTranslation', descKey: 'realTimeTranslationDesc' },
    { icon: Icons.MobileResponsiveIcon, titleKey: 'mobileResponsive', descKey: 'mobileResponsiveDesc' },
    { icon: Icons.CommunityEngagementIcon, titleKey: 'communityEngagement', descKey: 'communityEngagementDesc' },
    { icon: Icons.QualityAssuranceIcon, titleKey: 'qualityAssurance', descKey: 'qualityAssuranceDesc' },
    { icon: Icons.SecurePlatformIcon, titleKey: 'securePlatform', descKey: 'securePlatformDesc' },
];

const FeatureCard: React.FC<{ feature: Feature, delay: number }> = ({ feature, delay }) => {
    const t = useTranslations();
    const IconComponent = feature.icon;
    return (
        <div
            className="animate-on-scroll"
            style={{ transitionDelay: `${delay}ms` }}
        >
            <div 
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-150 flex items-start space-x-4 border-2 border-transparent hover:border-brand-primary h-full"
            >
                <div className="flex-shrink-0">
                    <IconComponent />
                </div>
                <div>
                    <h4 className="text-lg font-bold text-brand-dark dark:text-white mb-1">{t(feature.titleKey)}</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{t(feature.descKey)}</p>
                </div>
            </div>
        </div>
    );
};

const FeaturesGrid: React.FC = () => {
    const t = useTranslations();

    return (
        <section id="features" className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="space-y-12">
                    <div>
                        <h3 className="text-3xl font-bold text-center mb-8 text-brand-dark dark:text-white animate-on-scroll">{t('forBuyers')}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {buyerFeatures.map((feature, index) => <FeatureCard key={index} feature={feature} delay={index * 100} />)}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-center mb-8 text-brand-dark dark:text-white animate-on-scroll">{t('forSellers')}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {sellerFeatures.map((feature, index) => <FeatureCard key={index} feature={feature} delay={index * 100} />)}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-center mb-8 text-brand-dark dark:text-white animate-on-scroll">{t('platformWide')}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {platformFeatures.map((feature, index) => <FeatureCard key={index} feature={feature} delay={index * 100} />)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;