import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const loadingMessages = [
    '답변을 분석하고 있어요... 🔍',
    '당신의 웨딩 스타일을 찾는 중... 💒',
    '12가지 동물 중 매칭 중... 🦊',
    '거의 다 왔어요! ✨'
  ];
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const messageInterval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % loadingMessages.length);
    }, 700);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const animals = ['🦄', '🦊', '🐻', '🦢', '🐰', '🦁', '🐧', '🦋', '🐘', '🐱', '🐶', '🐿️'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-100 via-pink-50 to-white flex flex-col items-center justify-center p-4">
      <motion.div
        className="max-w-md w-full text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* Spinning animals */}
        <div className="relative h-32 mb-8">
          {animals.map((animal, index) => (
            <motion.span
              key={index}
              className="absolute text-3xl"
              style={{
                left: '50%',
                top: '50%',
              }}
              animate={{
                x: [
                  Math.cos((index / animals.length) * Math.PI * 2) * 60 - 15,
                  Math.cos(((index + 6) / animals.length) * Math.PI * 2) * 60 - 15,
                ],
                y: [
                  Math.sin((index / animals.length) * Math.PI * 2) * 60 - 15,
                  Math.sin(((index + 6) / animals.length) * Math.PI * 2) * 60 - 15,
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {animal}
            </motion.span>
          ))}
          
          {/* Center heart */}
          <motion.div
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
            }}
          >
            💕
          </motion.div>
        </div>

        {/* Loading message */}
        <motion.p
          key={messageIndex}
          className="text-lg font-medium text-gray-700 mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {loadingMessages[messageIndex]}
        </motion.p>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <p className="mt-4 text-gray-500">{progress}%</p>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
