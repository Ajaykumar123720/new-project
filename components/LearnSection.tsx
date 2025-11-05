
import React, { useState } from 'react';
import { LESSONS } from '../constants';
import { Lesson } from '../types';

interface LessonCardProps {
  lesson: Lesson;
  onClick: () => void;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white p-6 rounded-xl shadow-md transition-all duration-300 cursor-pointer border-l-4 border-brand-orange hover:-translate-y-1 hover:shadow-xl"
  >
    <h3 className="text-xl font-bold text-brand-navy mb-2">{lesson.title}</h3>
    <p className="text-gray-600">{lesson.shortDesc}</p>
  </div>
);

const LearnSection: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const handleLessonClick = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setTimeout(() => {
        document.getElementById('lessonDetail')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-brand-navy mb-6">📚 Learning Modules</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {LESSONS.map(lesson => (
          <LessonCard key={lesson.id} lesson={lesson} onClick={() => handleLessonClick(lesson)} />
        ))}
      </div>

      {selectedLesson && (
        <div id="lessonDetail" className="mt-12 p-8 bg-white rounded-xl shadow-lg animate-fade-in">
          {selectedLesson.content}
        </div>
      )}
    </div>
  );
};

export default LearnSection;
