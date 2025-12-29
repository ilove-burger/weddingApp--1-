import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StartScreen from './components/StartScreen';
import QuestionScreen from './components/QuestionScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultScreen from './components/ResultScreen';
import { questions, calculateResult } from './data/questions';
import { getAnimalById, animals } from './data/animals';

type Screen = 'start' | 'question' | 'loading' | 'result';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [resultAnimal, setResultAnimal] = useState(animals[0]);
  const [showShareToast, setShowShareToast] = useState(false);

  const handleStart = () => {
    setCurrentScreen('question');
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleAnswer = (animalId: string) => {
    const newAnswers = [...answers, animalId];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate result
      const resultId = calculateResult(newAnswers);
      const animal = getAnimalById(resultId);
      if (animal) {
        setResultAnimal(animal);
      }
      setCurrentScreen('loading');
    }
  };

  const handleLoadingComplete = () => {
    setCurrentScreen('result');
  };

  const handleRestart = () => {
    setCurrentScreen('start');
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleShare = () => {
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2000);
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {currentScreen === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <StartScreen onStart={handleStart} />
          </motion.div>
        )}

        {currentScreen === 'question' && (
          <motion.div
            key="question"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <QuestionScreen
              currentQuestion={currentQuestion}
              onAnswer={handleAnswer}
            />
          </motion.div>
        )}

        {currentScreen === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoadingScreen onComplete={handleLoadingComplete} />
          </motion.div>
        )}

        {currentScreen === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ResultScreen
              animal={resultAnimal}
              onRestart={handleRestart}
              onShare={handleShare}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Toast */}
      <AnimatePresence>
        {showShareToast && (
          <motion.div
            className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg z-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            📋 링크가 복사되었습니다!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
