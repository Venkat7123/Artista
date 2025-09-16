
import React, { useState } from 'react';
import { useTranslations } from '../../hooks/useTranslations';
import { getCreativeIdea } from '../../services/geminiService';
import { SparklesIcon } from '../common/Icon';

interface Message {
    text: string;
    sender: 'user' | 'ai';
}

const AIChatbot: React.FC = () => {
    const t = useTranslations();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { text: t('chatbotWelcome'), sender: 'ai' }
    ]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!userInput.trim()) return;

        const newMessages: Message[] = [...messages, { text: userInput, sender: 'user' }];
        setMessages(newMessages);
        setUserInput('');
        setIsLoading(true);

        const aiResponse = await getCreativeIdea(userInput);
        setMessages([...newMessages, { text: aiResponse, sender: 'ai' }]);
        setIsLoading(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 bg-brand-primary text-white p-4 rounded-full shadow-lg hover:bg-brand-primary/90 transition-transform hover:scale-110"
                aria-label="Open AI Assistant"
            >
                <SparklesIcon className="w-8 h-8" />
            </button>
        );
    }

    return (
        <div className="fixed bottom-8 right-8 w-96 h-[32rem] bg-white rounded-lg shadow-2xl flex flex-col z-50">
            <header className="bg-brand-primary text-white p-4 flex justify-between items-center rounded-t-lg">
                <h3 className="font-semibold">{t('aiChatbotTitle')}</h3>
                <button onClick={() => setIsOpen(false)} className="text-white">&times;</button>
            </header>
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-lg max-w-xs ${msg.sender === 'user' ? 'bg-blue-100 text-brand-dark' : 'bg-gray-100 text-brand-dark'}`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div className="flex justify-start">
                        <div className="p-3 rounded-lg bg-gray-100 text-brand-dark">
                            <span className="animate-pulse">...</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="p-4 border-t">
                <div className="flex space-x-2">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder={t('askMe')}
                        className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    />
                    <button onClick={handleSend} className="px-4 py-2 bg-brand-primary text-white rounded-md hover:bg-brand-primary/90" disabled={isLoading}>
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIChatbot;
