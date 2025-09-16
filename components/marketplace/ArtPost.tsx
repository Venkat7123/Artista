import React from 'react';
import { ArtPostType } from '../../types';
import { useTranslations } from '../../hooks/useTranslations';
import { LikeIcon, CommentIcon, CartIcon, BookmarkIcon } from '../common/Icon';

interface ArtPostProps {
  post: ArtPostType;
}

const ArtPost: React.FC<ArtPostProps> = ({ post }) => {
  const t = useTranslations();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 w-full max-w-lg mx-auto transition-transform duration-300 hover:scale-105">
      <div className="p-4 flex items-center space-x-3">
        <img src={post.artist.avatar} alt={post.artist.name} className="w-10 h-10 rounded-full object-cover" />
        <span className="font-semibold text-brand-dark">{post.artist.name}</span>
      </div>

      <div>
        <img src={post.image} alt={post.title} className="w-full h-auto object-cover" />
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-1 text-gray-600 hover:text-brand-accent transition-colors">
                    <LikeIcon className="w-6 h-6" />
                    <span>{post.likes}</span>
                </button>
                <button className="flex items-center space-x-1 text-gray-600 hover:text-brand-primary transition-colors">
                    <CommentIcon className="w-6 h-6" />
                </button>
            </div>
             <button className="text-gray-600 hover:text-brand-primary transition-colors">
                <BookmarkIcon className="w-6 h-6" />
            </button>
        </div>

        <h3 className="text-xl font-bold text-brand-dark">{post.title}</h3>
        <p className="text-gray-600 my-2">{post.description}</p>
        
        <div className="flex justify-between items-center mt-4">
            <span className="text-2xl font-bold text-brand-primary">${post.price}</span>
            <div className="flex items-center space-x-2">
                 <button className="px-4 py-2 text-sm text-brand-primary border border-brand-primary rounded-md hover:bg-brand-primary/10 transition-colors">{t('addToCart')}</button>
                 <button className="px-4 py-2 text-sm bg-brand-primary text-white rounded-md hover:bg-brand-primary/90 transition-colors">{t('buyNow')}</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ArtPost;