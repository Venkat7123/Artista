
import React, { useState } from 'react';
import { useTranslations } from '../../hooks/useTranslations';
import { generateStory, rateImage } from '../../services/geminiService';
import { SparklesIcon } from '../common/Icon';

interface AIToolsPanelProps {
    onStoryGenerated: (story: string) => void;
}

const AIToolsPanel: React.FC<AIToolsPanelProps> = ({ onStoryGenerated }) => {
    const t = useTranslations();
    const [isRating, setIsRating] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [score, setScore] = useState<number | null>(null);
    const [prompt, setPrompt] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            setSelectedFile(event.target.files[0]);
            setScore(null); // Reset score when new image is selected
        }
    };
    
    // FIX: Updated handleRateImage to convert the selected file to base64 and call the new rateImage service.
    const handleRateImage = async () => {
        if (!selectedFile) return;
        setIsRating(true);
        setScore(null);

        const reader = new FileReader();
        reader.readAsDataURL(selectedFile);
        reader.onload = async () => {
            try {
                const base64String = (reader.result as string)?.split(',')[1];
                if (base64String) {
                    const result = await rateImage(base64String, selectedFile.type);
                    setScore(result);
                } else {
                    console.error("Could not extract base64 string from file.");
                }
            } catch (error) {
                console.error("Error rating image:", error);
                // Optionally, set an error state here to show the user.
            } finally {
                setIsRating(false);
            }
        };
        reader.onerror = (error) => {
            console.error("Error converting file to base64:", error);
            setIsRating(false);
        };
    };

    const handleGenerateStory = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        const story = await generateStory(prompt);
        onStoryGenerated(story);
        setIsGenerating(false);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
            <h2 className="text-2xl font-bold text-brand-dark flex items-center"><SparklesIcon className="w-6 h-6 mr-2 text-brand-primary" />{t('aiToolsPanel')}</h2>

            {/* AI Image Rater */}
            <div className="space-y-2 border-t pt-4">
                <h3 className="font-semibold">{t('aiImageRater')}</h3>
                <p className="text-sm text-gray-500">Upload your artwork image to get an AI-powered quality score.</p>
                <input type="file" accept="image/*" onChange={handleFileChange} className="text-sm" />
                {selectedFile && (
                    <button 
                        onClick={handleRateImage} 
                        disabled={isRating}
                        className="w-full mt-2 px-4 py-2 bg-brand-primary text-white rounded-md hover:bg-brand-primary/90 disabled:bg-gray-400"
                    >
                        {isRating ? 'Rating...' : t('rateMyImage')}
                    </button>
                )}
                {score !== null && (
                    <p className="font-bold text-lg text-center mt-2">
                        {t('imageQualityScore', { score: score })}
                    </p>
                )}
            </div>

            {/* AI Story Generator */}
            <div className="space-y-2 border-t pt-4">
                <h3 className="font-semibold">{t('aiStoryGenerator')}</h3>
                <p className="text-sm text-gray-500">Let AI help you write a compelling story for your artwork.</p>
                <input 
                    type="text" 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={t('storyPrompt')}
                    className="w-full p-2 border rounded-md"
                />
                <button 
                    onClick={handleGenerateStory} 
                    disabled={isGenerating || !prompt}
                    className="w-full mt-2 px-4 py-2 bg-brand-secondary text-brand-dark rounded-md hover:bg-brand-secondary/90 disabled:bg-gray-400"
                >
                    {isGenerating ? 'Generating...' : t('generateStory')}
                </button>
            </div>
        </div>
    );
};

export default AIToolsPanel;