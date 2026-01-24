import React from 'react';
import { useHistory } from 'react-router-dom';
import { NeoCard } from '../../components/NeoCard';
import { NeoButton } from '../../components/NeoButton';

const posts = [
    {
        id: 1,
        category: 'AI Insight',
        time: '2m ago',
        title: 'Quantum Physics',
        excerpt: 'Deep dive into wave-particle duality and the observer effect...',
        tags: ['#PHYSICS', '#SCIENCE'],
        color: 'pink',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 2,
        category: 'Strategy',
        time: '1h ago',
        title: 'Project Alpha',
        excerpt: 'Key performance indicators and roadmap for the upcoming quarter...',
        tags: ['#WORK', '#ROADMAP'],
        color: 'blue',
        image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
];

export const LearningFeed: React.FC = () => {
    const history = useHistory();

    return (
        <div className="flex flex-col gap-6 px-4 pb-32">
            {posts.map((post) => (
                <NeoCard
                    key={post.id}
                    color={post.color as any}
                    className="shadow-hard-lg hover:shadow-hard p-0 cursor-pointer"
                    onClick={() => history.push('/note-details')}
                >
                    <div
                        className="w-full h-48 bg-cover bg-center border-b-4 border-black grayscale contrast-125 relative"
                        style={{ backgroundImage: `url(${post.image})` }}
                    >
                        <div className={`w-full h-full bg-neo-${post.color}/20 mix-blend-multiply`} />
                    </div>

                    <div className="p-5">
                        <div className="flex items-center justify-between mb-2">
                            <span className="bg-black text-white px-2 py-0.5 text-xs font-bold uppercase tracking-widest border border-white">
                                {post.category}
                            </span>
                            <span className="text-black text-xs font-bold">{post.time}</span>
                        </div>

                        <h4 className="text-white text-3xl font-black mb-3 leading-tight drop-shadow-md" style={{ WebkitTextStroke: '1px black' }}>
                            {post.title}
                        </h4>

                        <p className="text-black font-medium text-sm leading-relaxed mb-4 line-clamp-3 bg-white/50 p-2 border-2 border-black rounded-lg">
                            {post.excerpt}
                        </p>

                        <div className="flex items-center justify-between mt-4">
                            <div className="flex gap-2">
                                {post.tags.map(tag => (
                                    <span key={tag} className="text-xs font-black text-black">{tag}</span>
                                ))}
                            </div>
                            <NeoButton variant="secondary" className="px-4 py-2 h-auto text-sm">READ</NeoButton>
                        </div>
                    </div>
                </NeoCard>
            ))}
        </div>
    );
};
