import type React from 'react';

export enum Section {
  Home = 'home',
  Learn = 'learn',
  Quiz = 'quiz',
  Discuss = 'discuss',
  Admin = 'admin',
}

export interface Lesson {
  id: string;
  title: string;
  shortDesc: string;
  // Fix: Add import for React to resolve 'React.ReactNode' type error.
  content: React.ReactNode;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

export interface DiscussionPost {
  id: number;
  name: string;
  topic: string;
  message: string;
  date: string;
}
