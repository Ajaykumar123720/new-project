
import React from 'react';
import { Section } from '../types';

interface HomeSectionProps {
  onNavigate: (section: Section) => void;
}

const HomeSection: React.FC<HomeSectionProps> = ({ onNavigate }) => {
  return (
    <div className="bg-gradient-to-br from-brand-orange/70 via-brand-white to-brand-green/70 p-8 sm:p-16 rounded-2xl text-center shadow-xl">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-navy mb-4">
        Promote awareness of the Indian Constitution
      </h1>
      <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
        Learn the framework, fundamental rights, and duties through lessons, quizzes, and discussions.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={() => onNavigate(Section.Learn)}
          className="py-3 px-10 bg-brand-red text-white rounded-full text-lg font-bold transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:bg-red-700"
        >
          Start Learning
        </button>
        <button 
          onClick={() => onNavigate(Section.Quiz)}
          className="py-3 px-10 bg-gray-700 text-white rounded-full text-lg font-bold transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:bg-gray-800"
        >
          Take a Quiz
        </button>
      </div>
    </div>
  );
};

export default HomeSection;
