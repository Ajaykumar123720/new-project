
import React from 'react';
import type { Lesson, QuizQuestion } from './types';

const DetailHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl font-bold text-brand-navy mb-6 pb-2 border-b-2 border-brand-orange">{children}</h2>
);

const SubHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-xl font-semibold text-brand-orange mt-6 mb-3">{children}</h3>
);

const DetailList: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ul className="space-y-3">{children}</ul>
);

const DetailListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="p-3 bg-orange-50 rounded-md list-disc list-inside">{children}</li>
);

export const LESSONS: Lesson[] = [
    {
        id: 'preamble',
        title: '📜 Preamble',
        shortDesc: 'Understand the introduction and objectives of the Constitution.',
        content: (
            <>
                <DetailHeader>Preamble of the Constitution</DetailHeader>
                <p className="italic text-brand-navy p-4 bg-orange-100 border-l-4 border-brand-orange rounded-md my-6">
                    "WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens..."
                </p>
                <h3 className="text-xl font-semibold text-brand-navy mt-8 mb-4">Key Terms Explained:</h3>
                <DetailList>
                    <DetailListItem><strong>Sovereign:</strong> India is independent and not under any external authority.</DetailListItem>
                    <DetailListItem><strong>Socialist:</strong> Promotes social and economic equality for all.</DetailListItem>
                    <DetailListItem><strong>Secular:</strong> No state religion; equal respect for all religions.</DetailListItem>
                    <DetailListItem><strong>Democratic:</strong> Government elected by the people.</DetailListItem>
                    <DetailListItem><strong>Republic:</strong> Head of state is elected, not hereditary.</DetailListItem>
                </DetailList>
            </>
        )
    },
    {
        id: 'rights',
        title: '⚖️ Fundamental Rights',
        shortDesc: 'Learn about the rights guaranteed to all citizens.',
        content: (
            <>
                <DetailHeader>Fundamental Rights (Part III)</DetailHeader>
                <p className="mb-4">Six categories of rights guaranteed to all citizens:</p>
                <DetailList>
                    <DetailListItem><strong>Right to Equality (Articles 14-18):</strong> Equal treatment before law, no discrimination.</DetailListItem>
                    <DetailListItem><strong>Right to Freedom (Articles 19-22):</strong> Speech, expression, movement, assembly.</DetailListItem>
                    <DetailListItem><strong>Right against Exploitation (Articles 23-24):</strong> Prohibition of child labor and trafficking.</DetailListItem>
                    <DetailListItem><strong>Right to Freedom of Religion (Articles 25-28):</strong> Freedom to practice any religion.</DetailListItem>
                    <DetailListItem><strong>Cultural and Educational Rights (Articles 29-30):</strong> Protection of minorities.</DetailListItem>
                    <DetailListItem><strong>Right to Constitutional Remedies (Article 32):</strong> Right to approach Supreme Court.</DetailListItem>
                </DetailList>
            </>
        )
    },
    {
        id: 'duties',
        title: '🎯 Fundamental Duties',
        shortDesc: 'Know your responsibilities as a citizen.',
        content: (
             <>
                <DetailHeader>Fundamental Duties (Part IV-A)</DetailHeader>
                <p className="mb-4">Every citizen's moral obligations to the nation:</p>
                <DetailList>
                    <DetailListItem>Respect the National Flag and National Anthem.</DetailListItem>
                    <DetailListItem>Follow the ideals of the freedom struggle.</DetailListItem>
                    <DetailListItem>Protect sovereignty and integrity of India.</DetailListItem>
                    <DetailListItem>Defend the country when called upon.</DetailListItem>
                    <DetailListItem>Promote harmony and common brotherhood.</DetailListItem>
                    <DetailListItem>Preserve our composite culture.</DetailListItem>
                    <DetailListItem>Protect natural environment and wildlife.</DetailListItem>
                    <DetailListItem>Develop scientific temper and humanism.</DetailListItem>
                    <DetailListItem>Safeguard public property.</DetailListItem>
                    <DetailListItem>Strive for excellence in all spheres.</DetailListItem>
                    <DetailListItem>Provide education opportunities to children (6-14 years).</DetailListItem>
                </DetailList>
            </>
        )
    },
    {
        id: 'government',
        title: '🏛️ Government Structure',
        shortDesc: 'Explore the three organs of government.',
        content: (
            <>
                <DetailHeader>Three Organs of Government</DetailHeader>
                <SubHeader>1. Legislature (Parliament)</SubHeader>
                <DetailList>
                    <DetailListItem><strong>Lok Sabha:</strong> Lower House, 543 members, directly elected.</DetailListItem>
                    <DetailListItem><strong>Rajya Sabha:</strong> Upper House, 245 members, indirectly elected.</DetailListItem>
                    <DetailListItem><strong>Function:</strong> Makes laws for the country.</DetailListItem>
                </DetailList>
                <SubHeader>2. Executive</SubHeader>
                <DetailList>
                    <DetailListItem><strong>President:</strong> Head of State.</DetailListItem>
                    <DetailListItem><strong>Prime Minister:</strong> Head of Government.</DetailListItem>
                    <DetailListItem><strong>Council of Ministers:</strong> Assists PM in governance.</DetailListItem>
                    <DetailListItem><strong>Function:</strong> Implements and enforces laws.</DetailListItem>
                </DetailList>
                <SubHeader>3. Judiciary</SubHeader>
                <DetailList>
                    <DetailListItem><strong>Supreme Court:</strong> Highest court of the land.</DetailListItem>
                    <DetailListItem><strong>High Courts:</strong> State-level courts.</DetailListItem>
                    <DetailListItem><strong>Lower Courts:</strong> District and subordinate courts.</DetailListItem>
                    <DetailListItem><strong>Function:</strong> Interprets laws and delivers justice.</DetailListItem>
                </DetailList>
            </>
        )
    },
    {
        id: 'articles',
        title: '📋 Important Articles',
        shortDesc: 'Key constitutional provisions explained.',
        content: (
            <>
                <DetailHeader>Key Constitutional Articles</DetailHeader>
                <DetailList>
                    <DetailListItem><strong>Article 1:</strong> Name and territory of India.</DetailListItem>
                    <DetailListItem><strong>Article 14:</strong> Equality before law.</DetailListItem>
                    <DetailListItem><strong>Article 15:</strong> Prohibition of discrimination.</DetailListItem>
                    <DetailListItem><strong>Article 19:</strong> Freedom of speech and expression.</DetailListItem>
                    <DetailListItem><strong>Article 21:</strong> Right to life and personal liberty.</DetailListItem>
                    <DetailListItem><strong>Article 21A:</strong> Right to education (6-14 years).</DetailListItem>
                    <DetailListItem><strong>Article 32:</strong> Right to constitutional remedies.</DetailListItem>
                    <DetailListItem><strong>Article 44:</strong> Uniform civil code.</DetailListItem>
                    <DetailListItem><strong>Article 51A:</strong> Fundamental duties.</DetailListItem>
                    <DetailListItem><strong>Article 356:</strong> President's rule in states.</DetailListItem>
                    <DetailListItem><strong>Article 370:</strong> Special status to J&K (abrogated in 2019).</DetailListItem>
                </DetailList>
            </>
        )
    },
    {
        id: 'amendments',
        title: '🔄 Amendments',
        shortDesc: 'Evolution of the Constitution over time.',
        content: (
             <>
                <DetailHeader>Major Amendments</DetailHeader>
                <p className="mb-4">Over 105 amendments have been made to adapt to changing times:</p>
                <DetailList>
                    <DetailListItem><strong>1st Amendment (1951):</strong> Restrictions on freedom of speech, land reform.</DetailListItem>
                    <DetailListItem><strong>7th Amendment (1956):</strong> Reorganization of states.</DetailListItem>
                    <DetailListItem><strong>42nd Amendment (1976):</strong> Added "Socialist", "Secular", "Integrity" to Preamble.</DetailListItem>
                    <DetailListItem><strong>44th Amendment (1978):</strong> Right to property removed from Fundamental Rights.</DetailListItem>
                    <DetailListItem><strong>61st Amendment (1989):</strong> Reduced voting age from 21 to 18.</DetailListItem>
                    <DetailListItem><strong>73rd & 74th Amendments (1992):</strong> Panchayati Raj institutions.</DetailListItem>
                    <DetailListItem><strong>86th Amendment (2002):</strong> Right to Education (Article 21A).</DetailListItem>
                    <DetailListItem><strong>101st Amendment (2016):</strong> Goods and Services Tax (GST).</DetailListItem>
                    <DetailListItem><strong>103rd Amendment (2019):</strong> 10% reservation for economically weaker sections.</DetailListItem>
                </DetailList>
            </>
        )
    }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
    {
        question: "When was the Constitution of India adopted?",
        options: ["January 26, 1950", "November 26, 1949", "August 15, 1947", "January 26, 1949"],
        correct: 1
    },
    {
        question: "Who is known as the Father of the Indian Constitution?",
        options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Dr. B.R. Ambedkar", "Sardar Patel"],
        correct: 2
    },
    {
        question: "How many fundamental rights are there in the Indian Constitution?",
        options: ["5", "6", "7", "8"],
        correct: 1
    },
    {
        question: "Which article abolished untouchability?",
        options: ["Article 14", "Article 15", "Article 17", "Article 19"],
        correct: 2
    },
    {
        question: "The Constitution of India is:",
        options: ["Rigid", "Flexible", "Partly rigid and partly flexible", "Neither rigid nor flexible"],
        correct: 2
    },
    {
        question: "Right to Education is under which article?",
        options: ["Article 19", "Article 21", "Article 21A", "Article 32"],
        correct: 2
    },
    {
        question: "How many fundamental duties are there?",
        options: ["10", "11", "12", "13"],
        correct: 1
    },
    {
        question: "The term 'Socialist' was added to the Preamble by which amendment?",
        options: ["42nd", "44th", "52nd", "61st"],
        correct: 0
    },
    {
        question: "The minimum age for voting in India is:",
        options: ["16 years", "18 years", "21 years", "25 years"],
        correct: 1
    },
    {
        question: "The Supreme Court of India consists of how many judges (including Chief Justice)?",
        options: ["25", "31", "34", "Variable by law"],
        correct: 3
    }
];
