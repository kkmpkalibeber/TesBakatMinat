import { useState, useEffect } from 'react';
import IdentitySetup from './components/IdentitySetup';
import CBTLayout from './components/CBTLayout';
import ResultScreen from './components/ResultScreen';
import AdminPanel from './components/AdminPanel';
import { SIMULATION_QUESTIONS } from './data/simulationQuestions';
import { BAKAT_QUESTIONS } from './data/bakatQuestions';
import { Student, Question, TestCompletion } from './types';
import { collection, onSnapshot, setDoc, doc, deleteDoc, getDocs } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './lib/firebase';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'setup' | 'cbt' | 'result' | 'admin'>('setup');
  const [student, setStudent] = useState<Student | null>(null);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  
  // Dynamic persistent states
  const [completions, setCompletions] = useState<TestCompletion[]>([]);
  const [minatQuestions, setMinatQuestions] = useState<Question[]>(SIMULATION_QUESTIONS);
  const [bakatQuestions, setBakatQuestions] = useState<Question[]>(BAKAT_QUESTIONS);

  // Load from localStorage on initialization and sync with Firestore in real-time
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

      const storedActiveSession = localStorage.getItem('tbt_active_session');
      if (storedActiveSession) {
        const session = JSON.parse(storedActiveSession);
        if (session && session.student) {
          setStudent(session.student);
          setAnswers(session.answers || {});
          setCurrentScreen('cbt');
        }
      }
    } catch (e) {
      console.error('Error loading data from local storage:', e);
    }

    // Subscribe to Firestore for real-time completion record sync
    const completionsRef = collection(db, 'completions');
    const unsubscribe = onSnapshot(
      completionsRef,
      (snapshot) => {
        const list: TestCompletion[] = [];
        snapshot.forEach((d) => {
          list.push(d.data() as TestCompletion);
        });
        // Sort descending by timestamp/date
        list.sort((a, b) => {
          const timeA = new Date(a.timestamp).getTime() || 0;
          const timeB = new Date(b.timestamp).getTime() || 0;
          return timeB - timeA;
        });
        setCompletions(list);
        
        // Sync locally
        try {
          localStorage.setItem('tbt_completions', JSON.stringify(list));
        } catch (e) {
          console.error('Local storage synchronization error:', e);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'completions');
      }
    );

    return () => unsubscribe();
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

  // Add a test completion record to history and save to Firestore
  const handleSavedCompletion = async (newRec: TestCompletion) => {
    const updated = [newRec, ...completions.filter(item => item.id !== newRec.id)];
    setCompletions(updated);
    try {
      localStorage.setItem('tbt_completions', JSON.stringify(updated));
    } catch (e) {
      console.error('Error saving new completions locally:', e);
    }

    try {
      const docRef = doc(db, 'completions', newRec.id);
      await setDoc(docRef, newRec);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `completions/${newRec.id}`);
    }
  };

  // Clears list of registered completions globally (Firestore) and locally
  const handleClearCompletions = async () => {
    try {
      const completionsRef = collection(db, 'completions');
      const snapshot = await getDocs(completionsRef);
      const deletePromises = snapshot.docs.map((d) => deleteDoc(d.ref));
      await Promise.all(deletePromises);
      
      setCompletions([]);
      localStorage.removeItem('tbt_completions');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'completions');
    }
  };

  const handleStartTest = (info: Student) => {
    localStorage.removeItem('tbt_active_session');
    setStudent(info);
    setAnswers({});
    setCurrentScreen('cbt');
  };


  const handleFinishTest = async (finalAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>) => {
    setAnswers(finalAnswers);
    setCurrentScreen('result');
    localStorage.removeItem('tbt_active_session');
    
    if (student) {
      try {
        const sessionId = `${student.name}_${student.className}_${student.testType}`
          .replace(/[^a-zA-Z0-9_\-]/g, '_')
          .slice(0, 120);
        await deleteDoc(doc(db, 'active_sessions', sessionId));
      } catch (e) {
        console.error('Error deleting active session on finish:', e);
      }
    }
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
          onExit={async () => {
            if (student) {
              try {
                const sessionId = `${student.name}_${student.className}_${student.testType}`
                  .replace(/[^a-zA-Z0-9_\-]/g, '_')
                  .slice(0, 120);
                await deleteDoc(doc(db, 'active_sessions', sessionId));
              } catch (e) {
                console.error('Error deleting active session on exit:', e);
              }
            }
            localStorage.removeItem('tbt_active_session');
            setStudent(null);
            setAnswers({});
            setCurrentScreen('setup');
          }}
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
