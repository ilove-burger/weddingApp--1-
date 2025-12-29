import { motion } from 'framer-motion';
import { Heart, Sparkles, Gift } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen = ({ onStart }: StartScreenProps) => {
  const floatingEmojis = ['🦄', '🦊', '🐻', '🦢', '🐰', '🦁', '🐧', '🦋', '🐘', '🐱', '🐶', '🐿️'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-50 to-blue-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Floating emojis background */}
      {floatingEmojis.map((emoji, index) => (
        <motion.div
          key={index}
          className="absolute text-3xl"
          initial={{
            x: Math.random() * window.innerWidth,
            y: -50,
            opacity: 0.3,
          }}
          animate={{
            y: window.innerHeight + 50,
            rotate: 360,
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: index * 0.8,
            ease: 'linear',
          }}
        >
          {emoji}
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-md w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Title card */}
        <motion.div
          className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 text-center"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-6"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles size={14} />
            <span>🔥 10만 명이 참여한 테스트</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            className="text-3xl font-extrabold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-4"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            웨딩 동물 캐릭터 테스트
          </motion.h1>

          {/* Subtitle */}
          <p className="text-gray-600 mb-6 leading-relaxed">
            나의 결혼 준비 스타일은?<br />
            <span className="font-semibold text-purple-600">12가지 동물 중</span> 나와 어울리는 캐릭터를 찾아보세요!
          </p>

          {/* Animal preview */}
          <div className="flex justify-center gap-2 mb-8 flex-wrap">
            {floatingEmojis.map((emoji, index) => (
              <motion.span
                key={index}
                className="text-2xl"
                whileHover={{ scale: 1.3, rotate: 10 }}
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  y: {
                    duration: 1,
                    repeat: Infinity,
                    delay: index * 0.1,
                  },
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </div>

          {/* Start button */}
          <motion.button
            onClick={onStart}
            className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold py-4 px-8 rounded-2xl text-lg shadow-lg relative overflow-hidden group"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.5 }}
            />
            <span className="relative flex items-center justify-center gap-2">
              <Heart className="animate-pulse" size={20} />
              테스트 시작하기
              <Heart className="animate-pulse" size={20} />
            </span>
          </motion.button>

          {/* Info badges */}
          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <span>⏱️</span> 2분 소요
            </span>
            <span className="flex items-center gap-1">
              <span>📝</span> 10문항
            </span>
          </div>

          {/* Coupon hint */}
          <motion.div
            className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="flex items-center justify-center gap-2 text-orange-600 font-medium">
              <Gift size={18} />
              <span>테스트 완료 시 맞춤 쿠폰 지급!</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom decoration */}
        <motion.div
          className="text-center mt-6 text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          💍 특별한 결혼식을 준비하는 당신을 위해 💍
        </motion.div>
      </motion.div>
    </div>
  );
};

export default StartScreen;
