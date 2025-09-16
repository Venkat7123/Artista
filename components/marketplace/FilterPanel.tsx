import React from 'react';
import { useTranslations } from '../../hooks/useTranslations';

const FilterPanel: React.FC = () => {
    const t = useTranslations();
    const categories = ['All', 'Abstract', 'Watercolor', 'Digital Art', 'Sculpture', 'Oil Painting'];
    const artists = ['All', 'Elena Petrova', 'Kenji Tanaka', 'Aisha Khan', 'Marco Rossi', 'Carlos Gomez'];

    return (
        <div className="w-full bg-white p-6 rounded-lg shadow-md space-y-6">
            <h2 className="text-2xl font-bold text-brand-dark border-b pb-2">{t('filters')}</h2>

            <div>
                <h3 className="font-semibold mb-2">{t('priceRange')}</h3>
                <input type="range" min="0" max="2000" className="w-full" />
                <div className="flex justify-between text-sm text-gray-500">
                    <span>$0</span>
                    <span>$2000+</span>
                </div>
            </div>

             <div>
                <h3 className="font-semibold mb-2">{t('category')}</h3>
                <select className="w-full p-2 border rounded-md">
                    {/* FIX: Cast category to 'any' for translation to resolve TypeScript error. The fallback `|| cat` handles untranslated values. */}
                    {categories.map(cat => <option key={cat} value={cat}>{t(cat.toLowerCase() as any) || cat}</option>)}
                </select>
            </div>
            
             <div>
                <h3 className="font-semibold mb-2">{t('artist')}</h3>
                <select className="w-full p-2 border rounded-md">
                    {artists.map(artist => <option key={artist} value={artist}>{artist}</option>)}
                </select>
            </div>

            <div>
                <h3 className="font-semibold mb-2">{t('rating')}</h3>
                <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-6 h-6 text-yellow-400 cursor-pointer" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                </div>
            </div>
            
            <div>
                <h3 className="font-semibold mb-2">{t('sortBy')}</h3>
                <select className="w-full p-2 border rounded-md">
                    <option value="popularity">{t('popularity')}</option>
                    <option value="newest">{t('newest')}</option>
                    <option value="priceLowHigh">{t('priceLowHigh')}</option>
                    <option value="priceHighLow">{t('priceHighLow')}</option>
                </select>
            </div>
        </div>
    );
};

export default FilterPanel;