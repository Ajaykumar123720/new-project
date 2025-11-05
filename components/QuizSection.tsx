
import React, { useState, useEffect } from 'react';
import { QUIZ_QUESTIONS } from '../constants';

interface QuizSectionProps {
  onQuizComplete: (score: number) => void;
}

const QuizSection: React.FC<QuizSectionProps> = ({ onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const startQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setQuizFinished(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(startQuiz, []);

  const handleSelectAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    setIsAnswered(true);
    if (selectedAnswer === QUIZ_QUESTIONS[currentQuestionIndex].correct) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      onQuizComplete(score);
    }
  };

  if (quizFinished) {
    const percentage = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    let message = '';
    if (percentage >= 80) message = 'Excellent! You have great knowledge of the Constitution! 🎉';
    else if (percentage >= 60) message = 'Good job! Keep learning more! 👍';
    else message = 'Keep studying! You can do better! 📚';
    
    return (
      <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-lg max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy mb-4">Quiz Completed!</h2>
        <div className="text-5xl my-4">🏆</div>
        <div className="text-2xl sm:text-3xl font-bold text-brand-orange mb-4">
            Your Score: {score}/{QUIZ_QUESTIONS.length} ({percentage}%)
        </div>
        <p className="text-lg text-gray-700 mb-6">{message}</p>
        <button onClick={startQuiz} className="btn-quiz bg-brand-orange">Restart Quiz</button>
      </div>
    );
  }

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  return (
    <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-lg max-w-3xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy">🎓 Constitution Quiz</h2>
        <div className="text-lg font-bold text-brand-orange mt-2">Score: {score}/{QUIZ_QUESTIONS.length}</div>
      </div>

      <div className="p-6 bg-orange-50/50 rounded-lg border-l-4 border-brand-orange">
        <p className="text-sm font-semibold text-gray-600 mb-2">Question {currentQuestionIndex + 1} of {QUIZ_QUESTIONS.length}</p>
        <p className="text-lg font-semibold text-brand-navy">{currentQuestion.question}</p>
        <div className="mt-4 space-y-3">
          {currentQuestion.options.map((option, index) => {
            let optionClasses = 'border-gray-300 hover:bg-orange-100 hover:border-brand-orange';
            if (isAnswered) {
              if (index === currentQuestion.correct) {
                optionClasses = 'bg-brand-green/80 text-white border-brand-green';
              } else if (index === selectedAnswer) {
                optionClasses = 'bg-brand-red/80 text-white border-brand-red';
              }
            } else if (index === selectedAnswer) {
              optionClasses = 'bg-brand-orange/80 text-white border-brand-orange';
            }

            return (
              <div
                key={index}
                onClick={() => handleSelectAnswer(index)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${optionClasses}`}
              >
                {option}
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="flex justify-center mt-6">
        {!isAnswered ? (
          <button onClick={handleSubmit} disabled={selectedAnswer === null} className="btn-quiz bg-brand-green disabled:opacity-50 disabled:cursor-not-allowed">Submit Answer</button>
        ) : (
          <button onClick={handleNext} className="btn-quiz bg-brand-navy">Next Question</button>
        )}
      </div>
    </div>
  );
};

export default QuizSection;
