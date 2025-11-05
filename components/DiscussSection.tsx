
import React, { useState } from 'react';
import { DiscussionPost } from '../types';

interface DiscussSectionProps {
  discussions: DiscussionPost[];
  onAddDiscussion: (post: Omit<DiscussionPost, 'id' | 'date'>) => void;
}

const DiscussSection: React.FC<DiscussSectionProps> = ({ discussions, onAddDiscussion }) => {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && topic.trim() && message.trim()) {
      onAddDiscussion({ name, topic, message });
      setName('');
      setTopic('');
      setMessage('');
      alert('Discussion posted successfully!');
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold text-brand-navy mb-6">💬 Discussion Forum</h2>
      
      <div className="p-6 bg-orange-50/50 rounded-lg mb-8">
        <h3 className="text-xl font-semibold text-brand-navy mb-4">Start a Discussion</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Enter your name" className="form-input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
            <input type="text" value={topic} onChange={e => setTopic(e.target.value)} required placeholder="Discussion topic" className="form-input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
            <textarea value={message} onChange={e => setMessage(e.target.value)} required placeholder="Share your thoughts..." className="form-input min-h-[100px]"></textarea>
          </div>
          <button type="submit" className="btn-post bg-brand-orange hover:bg-brand-red">Post Discussion</button>
        </form>
      </div>

      <div>
        {discussions.length === 0 ? (
          <p className="text-center text-gray-500 py-10">No discussions yet. Be the first to start one!</p>
        ) : (
          <div className="space-y-4">
            {discussions.map(post => (
              <div key={post.id} className="bg-white p-5 rounded-lg border-l-4 border-brand-navy shadow-sm">
                <div className="flex justify-between items-center pb-2 mb-2 border-b">
                  <span className="font-bold text-brand-navy">{post.name}</span>
                  <span className="text-xs text-gray-500">{post.date}</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-1">{post.topic}</h4>
                <p className="text-gray-600 whitespace-pre-wrap">{post.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscussSection;
