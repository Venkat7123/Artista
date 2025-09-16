
import React from 'react';
import ArtPost from '../components/marketplace/ArtPost';
import FilterPanel from '../components/marketplace/FilterPanel';
import { mockArtPosts } from '../data/mockData';

const BuyerDashboard: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Filters Sidebar */}
                <aside className="lg:col-span-1">
                    <div className="sticky top-24">
                       <FilterPanel />
                    </div>
                </aside>

                {/* Main Feed */}
                <main className="lg:col-span-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       {mockArtPosts.map(post => (
                            <ArtPost key={post.id} post={post} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default BuyerDashboard;
