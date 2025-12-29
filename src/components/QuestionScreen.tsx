import { motion, AnimatePresence } from 'framer-motion';
import { questions } from '../data/questions';
import type { Question, Answer } from '../data/questions';

interface QuestionScreenProps {
  currentQuestion: number;
  onAnswer: (animalId: string) => void;
}

const QuestionScreen = ({ currentQuestion, onAnswer }: QuestionScreenProps) => {
  const question: Question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-300 via-pink-200 to-pink-100 flex flex-col">
      {/* Progress bar */}
      <div className="p-4">
        <div className="max-w-md mx-auto">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>질문 {currentQuestion + 1} / {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-3 bg-white/50 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Question area */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Question number badge */}
              <motion.div
                className="flex justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
              >
                <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full text-lg font-bold shadow-lg">
                  Q{currentQuestion + 1}
                </span>
              </motion.div>

              {/* Question text */}
              <motion.h2
                className="text-xl md:text-2xl font-bold text-center text-gray-800 px-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {question.question}
              </motion.h2>

              {/* Answers */}
              <div className="space-y-4">
                {question.answers.map((answer: Answer, index: number) => (
                  <motion.button
                    key={index}
                    onClick={() => onAnswer(answer.animalId)}
                    className="w-full bg-white hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 rounded-3xl p-5 md:p-6 shadow-lg border-2 border-transparent hover:border-pink-400 text-left transition-all"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.03, x: 8 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-pink-400 to-pink-500 rounded-full flex items-center justify-center font-bold text-white text-lg shadow-md">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="text-gray-800 font-semibold text-base md:text-lg">
                        {answer.text}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="p-4 text-center text-pink-600 text-sm font-medium">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💡 직감적으로 선택해주세요!
        </motion.div>
      </div>
    </div>
  );
};

export default QuestionScreen;
