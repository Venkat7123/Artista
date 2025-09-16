
import React, { useState } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import AIToolsPanel from '../components/seller/AIToolsPanel';
import AIChatbot from '../components/seller/AIChatbot';

const SellerDashboard: React.FC = () => {
    const t = useTranslations();
    const [description, setDescription] = useState('');
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleStoryGenerated = (story: string) => {
        setDescription(story);
    };
    
    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        if(event.target.files && event.target.files[0]){
            const file = event.target.files[0];
            setImagePreview(URL.createObjectURL(file));
        }
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Main Content: Create Post */}
                <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-brand-dark mb-4">{t('createPostTitle')}</h2>
                    <form className="space-y-4">
                        <div>
                            <label className="block font-semibold mb-1">{t('artTitle')}</label>
                            <input type="text" className="w-full p-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block font-semibold mb-1">{t('artDescription')}</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={6}
                                className="w-full p-2 border rounded-md"
                            ></textarea>
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block font-semibold mb-1">{t('artCategory')}</label>
                                <input type="text" className="w-full p-2 border rounded-md" />
                            </div>
                            <div>
                                <label className="block font-semibold mb-1">{t('artPrice')}</label>
                                <input type="number" className="w-full p-2 border rounded-md" />
                            </div>
                        </div>
                        <div>
                             <label className="block font-semibold mb-1">{t('uploadImage')}</label>
                             <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full text-sm"/>
                             {imagePreview && <img src={imagePreview} alt="Artwork preview" className="mt-4 rounded-md max-h-64"/>}
                        </div>
                        <button type="submit" className="w-full px-4 py-3 bg-brand-primary text-white font-bold rounded-md hover:bg-brand-primary/90">
                            {t('post')}
                        </button>
                    </form>
                </div>

                {/* Right Sidebar: AI Tools */}
                <div className="md:col-span-1">
                    <AIToolsPanel onStoryGenerated={handleStoryGenerated} />
                </div>
            </div>
            <AIChatbot />
        </div>
    );
};

export default SellerDashboard;
