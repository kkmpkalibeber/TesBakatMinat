import { useState, useEffect } from 'react';
import IdentitySetup from './components/IdentitySetup';
import CBTLayout from './components/CBTLayout';
import ResultScreen from './components/ResultScreen';
import AdminPanel from './components/AdminPanel';
import { SIMULATION_QUESTIONS } from './data/simulationQuestions';
import { BAKAT_QUESTIONS } from './data/bakatQuestions';
import { Student, Question, TestCompletion } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'setup' | 'cbt' | 'result' | 'admin'>('setup');
  const [student, setStudent] = useState<Student | null>(null);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  
  // Dynamic persistent states
  const [completions, setCompletions] = useState<TestCompletion[]>([]);
  const [minatQuestions, setMinatQuestions] = useState<Question[]>(SIMULATION_QUESTIONS);
  const [bakatQuestions, setBakatQuestions] = useState<Question[]>(BAKAT_QUESTIONS);

  // Load from localStorage on initialization
  useEffect(() => {
    try {
      const storedCompletions = localStorage.getItem('tbt_completions');
      if (storedCompletions) {
        setCompletions(JSON.parse(storedCompletions));
      }

      const storedMinat = localStorage.getItem('tbt_questions');
      if (storedMinat) {
        setMinatQuestions(JSON.parse(storedMinat));
      }

      const storedBakat = localStorage.getItem('tbt_bakat_questions');
      if (storedBakat) {
        setBakatQuestions(JSON.parse(storedBakat));
      }
    } catch (e) {
      console.error('Error loading data from local storage:', e);
    }
  }, []);

  // Save questions when they change
  const handleApplyMinatQuestions = (newQuestions: Question[]) => {
    setMinatQuestions(newQuestions);
    try {
      localStorage.setItem('tbt_questions', JSON.stringify(newQuestions));
    } catch (e) {
      console.error('Error saving new minat questions:', e);
    }
  };

  const handleApplyBakatQuestions = (newQuestions: Question[]) => {
    setBakatQuestions(newQuestions);
    try {
      localStorage.setItem('tbt_bakat_questions', JSON.stringify(newQuestions));
    } catch (e) {
      console.error('Error saving new bakat questions:', e);
    }
  };

  // Add a test completion record to history
  const handleSavedCompletion = (newRec: TestCompletion) => {
    const updated = [newRec, ...completions.filter(item => item.name !== newRec.name || item.className !== newRec.className || item.testType !== newRec.testType)];
    setCompletions(updated);
    try {
      localStorage.setItem('tbt_completions', JSON.stringify(updated));
    } catch (e) {
      console.error('Error saving new completions:', e);
    }
  };

  // Clears list of registered completions
  const handleClearCompletions = () => {
    setCompletions([]);
    try {
      localStorage.removeItem('tbt_completions');
    } catch (e) {
      console.error('Error clearing completions:', e);
    }
  };

  const handleStartTest = (info: Student) => {
    setStudent(info);
    setAnswers({});
    setCurrentScreen('cbt');
  };

  const handleFinishTest = (finalAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>) => {
    setAnswers(finalAnswers);
    setCurrentScreen('result');
  };

  const activeQuestions = student?.testType === 'bakat' ? bakatQuestions : minatQuestions;

  return (
    <div id="application-router-portal" className="min-h-screen text-slate-900 bg-slate-50 selection:bg-indigo-500 selection:text-white">
      {currentScreen === 'setup' && (
        <IdentitySetup
          onStart={handleStartTest}
          onEnterAdmin={() => setCurrentScreen('admin')}
        />
      )}

      {currentScreen === 'cbt' && student && (
        <CBTLayout
          student={student}
          questions={activeQuestions}
          onFinish={handleFinishTest}
          onExit={() => setCurrentScreen('setup')}
        />
      )}

      {currentScreen === 'result' && student && (
        <ResultScreen
          student={student}
          answers={answers}
          questions={activeQuestions}
          onRestart={() => {
            setStudent(null);
            setAnswers({});
            setCurrentScreen('setup');
          }}
          onSavedCompletion={handleSavedCompletion}
        />
      )}

      {currentScreen === 'admin' && (
        <AdminPanel
          completions={completions}
          minatQuestions={minatQuestions}
          bakatQuestions={bakatQuestions}
          onApplyMinatQuestions={handleApplyMinatQuestions}
          onApplyBakatQuestions={handleApplyBakatQuestions}
          onClearCompletions={handleClearCompletions}
          onBackToMain={() => setCurrentScreen('setup')}
        />
      )}
    </div>
  );
}
